import { getWallpaper } from '@/lib/wallpapers';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

const APPEARANCES = ['light', 'dark', 'auto'];
const WALLPAPERS = ['tahoe', 'sequoia', 'sunset', 'ocean', 'forest', 'graphite'];

export default function PhoneSettings() {
  const [settings, update] = useMacSettings();

  return (
    <div className="flex flex-col gap-3 p-2.5">
      <div>
        <p className="mb-1.5 px-1 text-[10px] uppercase tracking-wide text-white/50">Appearance</p>
        <div className="flex gap-1 rounded-xl bg-white/12 p-1">
          {APPEARANCES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => update({ appearance: mode })}
              className={cn(
                'flex-1 rounded-lg py-1.5 text-[10.5px] font-medium capitalize transition',
                settings.appearance === mode ? 'bg-white text-black' : 'text-white/80',
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-1.5 px-1 text-[10px] uppercase tracking-wide text-white/50">Wallpaper</p>
        <div className="grid grid-cols-3 gap-1.5">
          {WALLPAPERS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => update({ wallpaper: id })}
              className={cn(
                'h-14 rounded-lg border-2 transition',
                settings.wallpaper === id ? 'border-white' : 'border-transparent',
              )}
              style={getWallpaper(id).style}
              aria-label={id}
            />
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-white/12 px-3 py-2 text-[10.5px] text-white/70">
        iPhone Mirroring · iOS 26.1
        <br />
        Connected to Sequoia Desktop
      </div>
    </div>
  );
}
