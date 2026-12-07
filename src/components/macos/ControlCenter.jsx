import { Bluetooth, Moon, Sun, Volume2, Wifi, Airplay, MonitorSmartphone } from 'lucide-react';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

export default function ControlCenter() {
  const [settings, update] = useMacSettings();

  return (
    <div className="absolute right-2 top-[32px] w-[312px] rounded-[16px] border border-white/20 bg-black/40 p-2.5 text-white shadow-[0_22px_55px_rgba(0,0,0,0.45)] backdrop-blur-2xl mac-menu-in">
      <div className="grid grid-cols-2 gap-2">
        <ConnectivityTile
          icon={<Wifi size={16} />}
          title="Wi-Fi"
          subtitle={settings.wifi ? settings.wifiNetwork : 'Off'}
          active={settings.wifi}
          onClick={() => update({ wifi: !settings.wifi })}
        />
        <ConnectivityTile
          icon={<Bluetooth size={16} />}
          title="Bluetooth"
          subtitle={settings.bluetooth ? 'On' : 'Off'}
          active={settings.bluetooth}
          onClick={() => update({ bluetooth: !settings.bluetooth })}
        />
        <ConnectivityTile
          icon={<MonitorSmartphone size={16} />}
          title="AirDrop"
          subtitle="Contacts Only"
          active
          onClick={() => {}}
        />
        <ConnectivityTile
          icon={<Moon size={16} />}
          title="Focus"
          subtitle="Off"
          onClick={() => {}}
        />
      </div>

      <div className="mt-2 rounded-[12px] bg-white/10 px-3 py-2.5">
        <div className="flex items-center justify-between text-[11.5px] font-semibold">
          <span className="flex items-center gap-1.5">
            <Sun size={13} /> Display
          </span>
          <span className="tabular-nums text-white/65">{settings.brightness}%</span>
        </div>
        <input
          type="range"
          min="35"
          max="100"
          value={settings.brightness}
          onChange={(event) => update({ brightness: Number(event.target.value) })}
          aria-label="Display brightness"
          className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-white"
          style={{
            background: `linear-gradient(to right, #ffffff ${((settings.brightness - 35) / 65) * 100}%, rgba(255,255,255,0.25) ${((settings.brightness - 35) / 65) * 100}%)`,
          }}
        />
      </div>

      <div className="mt-2 rounded-[12px] bg-white/10 px-3 py-2.5">
        <div className="flex items-center justify-between text-[11.5px] font-semibold">
          <span className="flex items-center gap-1.5">
            <Volume2 size={13} /> Sound
          </span>
          <span className="tabular-nums text-white/65">{settings.muted ? 'Muted' : `${settings.volume}%`}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={settings.muted ? 0 : settings.volume}
          onChange={(event) =>
            update({ volume: Number(event.target.value), muted: Number(event.target.value) === 0 })
          }
          aria-label="Output volume"
          className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-white"
          style={{
            background: `linear-gradient(to right, #ffffff ${settings.muted ? 0 : settings.volume}%, rgba(255,255,255,0.25) ${settings.muted ? 0 : settings.volume}%)`,
          }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between rounded-[12px] bg-white/10 px-3 py-2.5">
        <span className="flex items-center gap-1.5 text-[11.5px] font-semibold">
          <Airplay size={13} /> Appearance
        </span>
        <div className="flex gap-1 rounded-full bg-black/25 p-0.5">
          {[
            { id: 'light', icon: Sun },
            { id: 'dark', icon: Moon },
          ].map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => update({ appearance: option.id })}
                aria-label={`${option.id} appearance`}
                className={cn(
                  'flex h-5 w-7 items-center justify-center rounded-full transition',
                  settings.appearance === option.id ? 'bg-white text-neutral-800' : 'text-white/70',
                )}
              >
                <Icon size={11} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ConnectivityTile({ icon, title, subtitle, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 rounded-[12px] bg-white/10 px-2.5 py-2 text-left transition hover:bg-white/15"
    >
      <span
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition',
          active ? 'bg-[var(--mac-accent)] text-white' : 'bg-white/20 text-white/80',
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[11.5px] font-semibold leading-tight">{title}</span>
        <span className="block truncate text-[10px] leading-tight text-white/60">{subtitle}</span>
      </span>
    </button>
  );
}
