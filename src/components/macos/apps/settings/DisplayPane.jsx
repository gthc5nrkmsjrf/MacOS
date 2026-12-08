import { useMacSettings } from '@/lib/macSettings';
import { Group, PaneHeader, Row, Slider, Toggle } from './SettingsControls';

export default function DisplaysPane() {
  const [settings, update] = useMacSettings();

  return (
    <div>
      <PaneHeader title="Displays" description="Built-in Liquid Retina XDR display — 14.2-inch, 3024 × 1964." />

      <div className="mx-5 mt-3 flex justify-center rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] py-4">
        <div className="flex flex-col items-center">
          <div className="relative flex h-[76px] w-[126px] items-center justify-center rounded-[6px] border-[3px] border-[rgb(var(--mac-text-2))] bg-gradient-to-br from-sky-300 via-indigo-400 to-rose-300">
            <span className="text-[9px] font-medium text-white/90">MacBook Pro</span>
          </div>
          <div className="mt-1 h-[3px] w-[150px] rounded-b-[4px] bg-[rgb(var(--mac-text-2))]/60" />
        </div>
      </div>

      <Group>
        <Row label="Brightness">
          <Slider
            value={settings.brightness}
            min={35}
            max={100}
            onChange={(value) => update({ brightness: value })}
          />
        </Row>
        <Row label="True Tone" description="Adapt the display to ambient light">
          <Toggle
            checked={settings.trueTone}
            onChange={(value) => update({ trueTone: value })}
            label="True Tone"
          />
        </Row>
        <Row label="Night Shift" description="Shift colors to the warmer end of the spectrum">
          <Toggle
            checked={settings.nightShift}
            onChange={(value) => update({ nightShift: value })}
            label="Night Shift"
          />
        </Row>
      </Group>

      <Group>
        <Row label="Resolution" description="Default for display" />
        <Row label="Refresh rate" description="ProMotion up to 120 Hz" />
        <Row label="Color profile" description="Apple XDR Display (P3-1600 nits)" />
      </Group>
    </div>
  );
}
