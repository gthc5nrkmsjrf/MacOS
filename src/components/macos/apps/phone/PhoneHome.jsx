import AppIcon from '../../AppIcon';

const MINI = [
  { id: 'calculator', label: 'Calculator' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'photos', label: 'Photos' },
  { id: 'settings', label: 'Settings' },
];

const MIRROR = [
  { id: 'calendar', label: 'Calendar' },
  { id: 'maps', label: 'Maps' },
  { id: 'shortcuts', label: 'Shortcuts' },
  { id: 'appstore', label: 'App Store' },
];

export default function PhoneHome({ onOpen, onOpenApp }) {
  const now = new Date();

  return (
    <div className="flex min-h-0 flex-1 flex-col px-3 pb-2">
      <div className="pt-1 text-center text-white">
        <p className="text-[9.5px] uppercase tracking-wide text-white/60">
          {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <p className="text-[28px] font-light leading-tight">
          {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-x-2 gap-y-3">
        {MINI.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onOpen(app.id)}
            className="flex flex-col items-center gap-1 active:opacity-70"
          >
            <span className="h-11 w-11">
              <AppIcon app={app.id} />
            </span>
            <span className="max-w-full truncate text-[8.5px] text-white">{app.label}</span>
          </button>
        ))}

        {MIRROR.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onOpenApp?.(app.id)}
            className="flex flex-col items-center gap-1 active:opacity-70"
          >
            <span className="h-11 w-11">
              <AppIcon app={app.id} />
            </span>
            <span className="max-w-full truncate text-[8.5px] text-white">{app.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-center gap-1.5 pb-2 pt-3">
        <span className="h-[5px] w-[5px] rounded-full bg-white" />
        <span className="h-[5px] w-[5px] rounded-full bg-white/35" />
      </div>

      <div className="flex items-center justify-around rounded-[22px] border border-white/15 bg-white/15 px-3 py-2 backdrop-blur">
        {MINI.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => onOpen(app.id)}
            className="h-9 w-9 active:opacity-70"
            aria-label={app.label}
          >
            <AppIcon app={app.id} />
          </button>
        ))}
      </div>
    </div>
  );
}
