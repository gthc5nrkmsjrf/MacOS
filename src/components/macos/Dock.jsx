import { useEffect, useState } from 'react';
import AppIcon from './AppIcon';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

const APPS = [
  { id: 'finder', label: 'Finder' },
  { id: 'launchpad', label: 'Launchpad' },
  { id: 'safari', label: 'Safari' },
  { id: 'messages', label: 'Messages' },
  { id: 'facetime', label: 'FaceTime' },
  { id: 'notes', label: 'Notes' },
  { id: 'reminders', label: 'Reminders', desktopOnly: true },
  { id: 'maps', label: 'Maps', desktopOnly: true },
  { id: 'shortcuts', label: 'Shortcuts', desktopOnly: true },
  { id: 'xcode', label: 'Xcode', desktopOnly: true },
  { id: 'developer', label: 'Apple Developer', desktopOnly: true },
  { id: 'phone', label: 'iPhone Mirroring', desktopOnly: true },
  { id: 'terminal', label: 'Terminal' },
  { id: 'calculator', label: 'Calculator', desktopOnly: true },
  { id: 'calendar', label: 'Calendar', desktopOnly: true },
  { id: 'photos', label: 'Photos', desktopOnly: true },
  { id: 'appstore', label: 'App Store', desktopOnly: true },
  { id: 'settings', label: 'System Settings' },
];

export default function Dock({ onOpen, onLaunchpad, running }) {
  const [settings] = useMacSettings();
  const [hovered, setHovered] = useState(null);
  const [peek, setPeek] = useState(false);
  const [viewport, setViewport] = useState(
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  );

  useEffect(() => {
    const onResize = () => setViewport(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const count = APPS.length + 1;
  const fit = Math.floor((viewport - 56) / count) - 6;
  const base = Math.min(72, Math.max(30, Math.min(settings.dockSize, fit)));
  const magnify = Math.max(1, settings.dockMagnify);
  const vertical = settings.dockPosition !== 'bottom';
  const hidden = settings.dockAutohide && !peek;

  const scaleFor = (index) => {
    if (hovered === null || magnify <= 1) return 1;
    const distance = Math.abs(index - hovered);
    const falloff = Math.max(0, 1 - distance / 2.6);
    return 1 + (magnify - 1) * falloff;
  };

  const positionClass =
    settings.dockPosition === 'left'
      ? 'left-0 top-0 bottom-0 items-center justify-center pl-1.5'
      : settings.dockPosition === 'right'
        ? 'right-0 top-0 bottom-0 items-center justify-center pr-1.5'
        : 'inset-x-0 bottom-0 items-end justify-center pb-[10px]';

  const translate = hidden
    ? settings.dockPosition === 'left'
      ? '-translate-x-[calc(100%-4px)]'
      : settings.dockPosition === 'right'
        ? 'translate-x-[calc(100%-4px)]'
        : 'translate-y-[calc(100%-6px)]'
    : 'translate-x-0 translate-y-0';

  const edgeClass =
    settings.dockPosition === 'left'
      ? 'left-0 top-0 bottom-0 w-1.5'
      : settings.dockPosition === 'right'
        ? 'right-0 top-0 bottom-0 w-1.5'
        : 'inset-x-0 bottom-0 h-1.5';

  return (
    <>
      {settings.dockAutohide && (
        <div
          className={cn('fixed z-[495]', edgeClass)}
          onMouseEnter={() => setPeek(true)}
        />
      )}
      <div className={cn('pointer-events-none fixed z-[500] flex', positionClass)}>
        <div
          onMouseEnter={() => setPeek(true)}
          onMouseLeave={() => {
            setPeek(false);
            setHovered(null);
          }}
          className={cn(
            'pointer-events-auto flex max-w-[calc(100vw-8px)] select-none gap-1.5 rounded-[22px] border border-white/25 bg-white/25 px-2 py-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-2xl transition-transform duration-300 ease-out',
            vertical ? 'flex-col' : 'flex-row items-end',
            translate,
          )}
        >
          {APPS.map((app, index) => (
            <DockItem
              key={app.id}
              app={app}
              size={base * scaleFor(index)}
              running={running.includes(app.id)}
              vertical={vertical}
              indicators={settings.dockIndicators}
              onHover={() => setHovered(index)}
              onClick={() => (app.id === 'launchpad' ? onLaunchpad() : onOpen(app.id))}
            />
          ))}
          <div
            className={cn(
              'self-center bg-white/35',
              vertical ? 'my-1 h-px w-8' : 'mx-1 h-9 w-px',
            )}
          />
          <DockItem
            app={{ id: 'trash', label: 'Trash' }}
            size={base}
            running={running.includes('trash')}
            vertical={vertical}
            indicators={settings.dockIndicators}
            onHover={() => setHovered(APPS.length + 1)}
            onClick={() => onOpen('trash')}
          />
        </div>
      </div>
    </>
  );
}

function DockItem({ app, size, running, vertical, indicators, onHover, onClick }) {
  return (
    <div
      className={cn(
        'group relative flex items-center',
        vertical ? 'flex-row' : 'flex-col',
        app.desktopOnly && 'hidden sm:flex',
      )}
      onMouseEnter={onHover}
    >
      <span
        className={cn(
          'pointer-events-none absolute whitespace-nowrap rounded-[6px] border border-black/10 bg-[rgb(var(--mac-panel))] px-2 py-1 text-[11px] font-medium text-[rgb(var(--mac-text))] opacity-0 shadow-lg transition-opacity group-hover:opacity-100',
          vertical ? 'left-[calc(100%+8px)] top-1/2 -translate-y-1/2' : '-top-[30px] left-1/2 -translate-x-1/2',
        )}
      >
        {app.label}
      </span>
      <button
        type="button"
        onClick={onClick}
        aria-label={app.label}
        className="mac-dock-icon"
        style={{ width: size, height: size }}
      >
        <span className="block h-full w-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.32)]">
          <AppIcon app={app.id} />
        </span>
      </button>
      {!vertical && (
        <span
          className={cn(
            'mt-1 h-[3px] w-[3px] rounded-full bg-white/90 shadow',
            running && indicators ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
