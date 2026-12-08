import { Check } from 'lucide-react';
import { ACCENTS, useMacSettings } from '@/lib/macSettings';
import { Group, PaneHeader, Row } from './SettingsControls';
import { cn } from '@/lib/utils';

const MODES = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'auto', label: 'Auto' },
];

export default function AppearancePane() {
  const [settings, update] = useMacSettings();

  return (
    <div>
      <PaneHeader title="Appearance" description="Choose how windows, menus and the Dock look on this Mac." />

      <div className="mx-5 mt-3 grid grid-cols-3 gap-3">
        {MODES.map((mode) => {
          const active = settings.appearance === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => update({ appearance: mode.id })}
              className="group text-left"
            >
              <div
                className={cn(
                  'relative aspect-[16/10] w-full overflow-hidden rounded-[8px] ring-1 transition',
                  active ? 'ring-2 ring-[var(--mac-accent)]' : 'ring-[var(--mac-border)] group-hover:ring-[rgb(var(--mac-text-3))]',
                )}
              >
                {mode.id === 'auto' ? (
                  <div className="flex h-full">
                    <div className="relative h-full w-1/2 bg-[#e9e9ec]">
                      <div className="absolute inset-x-2 top-2 h-3 rounded-[3px] bg-white shadow-sm" />
                    </div>
                    <div className="relative h-full w-1/2 bg-[#1c1c1e]">
                      <div className="absolute inset-x-2 top-2 h-3 rounded-[3px] bg-[#3a3a3c]" />
                    </div>
                  </div>
                ) : (
                  <div
                    className="relative h-full"
                    style={{ backgroundColor: mode.id === 'dark' ? '#1c1c1e' : '#e9e9ec' }}
                  >
                    <div
                      className="absolute inset-x-2 top-2 h-3 rounded-[3px] shadow-sm"
                      style={{ backgroundColor: mode.id === 'dark' ? '#3a3a3c' : '#ffffff' }}
                    />
                    <div
                      className="absolute inset-x-2 top-6 h-1.5 rounded-full opacity-40"
                      style={{ backgroundColor: mode.id === 'dark' ? '#ffffff' : '#000000' }}
                    />
                    <div
                      className="absolute inset-x-2 top-9 h-1.5 w-2/3 rounded-full opacity-25"
                      style={{ backgroundColor: mode.id === 'dark' ? '#ffffff' : '#000000' }}
                    />
                  </div>
                )}
                {active && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--mac-accent)]">
                    <Check size={10} className="text-white" strokeWidth={3} />
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-[11.5px] font-medium">{mode.label}</div>
            </button>
          );
        })}
      </div>

      <div className="mx-5 mt-5 text-[11px] font-semibold text-[rgb(var(--mac-text-2))]">
        Accent color
      </div>
      <Group>
        <Row label="Accent color" description="Used for selections, buttons and highlights">
          <div className="flex flex-wrap justify-end gap-1.5">
            {ACCENTS.map((accent) => (
              <button
                key={accent.id}
                type="button"
                onClick={() => update({ accent: accent.id })}
                aria-label={accent.name}
                className={cn(
                  'flex h-[18px] w-[18px] items-center justify-center rounded-full ring-1 ring-black/10 transition',
                  settings.accent === accent.id && 'ring-2 ring-[rgb(var(--mac-text-2))] ring-offset-1',
                )}
                style={{ backgroundColor: accent.hex }}
              >
                {settings.accent === accent.id && <Check size={10} className="text-white" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </Row>
      </Group>
    </div>
  );
}
