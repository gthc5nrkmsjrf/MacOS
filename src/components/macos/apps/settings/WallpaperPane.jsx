import { useMacSettings } from '@/lib/macSettings';
import { WALLPAPERS } from '@/lib/wallpapers';
import { PaneHeader } from './SettingsControls';
import { cn } from '@/lib/utils';

export default function WallpaperPane() {
  const [settings, update] = useMacSettings();

  return (
    <div>
      <PaneHeader
        title="Wallpaper"
        description="Choose the picture that fills the desktop on every display connected to this Mac."
      />

      <div className="mx-5 mt-3 grid grid-cols-2 gap-3">
        {WALLPAPERS.map((wallpaper) => (
          <button
            key={wallpaper.id}
            type="button"
            onClick={() => update({ wallpaper: wallpaper.id })}
            className="group text-left"
          >
            <div
              className={cn(
                'aspect-[16/10] w-full rounded-[8px] bg-cover bg-center ring-1 transition',
                settings.wallpaper === wallpaper.id
                  ? 'ring-2 ring-[var(--mac-accent)]'
                  : 'ring-[var(--mac-border)] group-hover:ring-[rgb(var(--mac-text-3))]',
              )}
              style={wallpaper.style}
            />
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="truncate text-[11.5px] font-medium">{wallpaper.name}</span>
              {settings.wallpaper === wallpaper.id ? (
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[var(--mac-accent)]">
                  Current
                </span>
              ) : (
                <span className="shrink-0 text-[10px] text-[rgb(var(--mac-text-3))]">
                  {wallpaper.family}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      <p className="mx-5 mt-4 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">
        Dynamic Desktop wallpapers change with the time of day.
      </p>
    </div>
  );
}
