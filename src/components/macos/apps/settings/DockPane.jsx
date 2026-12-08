import { useMacSettings } from '@/lib/macSettings';
import { Group, PaneHeader, Row, Segmented, Slider, Toggle } from './SettingsControls';

export default function DockPane() {
  const [settings, update] = useMacSettings();

  return (
    <div>
      <PaneHeader title="Desktop & Dock" description="Size, magnification and placement of the Dock." />

      <div className="mx-5 mt-3 text-[11px] font-semibold text-[rgb(var(--mac-text-2))]">Dock</div>
      <Group>
        <Row label="Size" description={`${settings.dockSize} pixels`}>
          <Slider
            value={settings.dockSize}
            min={32}
            max={72}
            onChange={(value) => update({ dockSize: value })}
          />
        </Row>
        <Row label="Magnification" description={`${settings.dockMagnify.toFixed(1)}×`}>
          <Slider
            value={Math.round(settings.dockMagnify * 10)}
            min={10}
            max={20}
            onChange={(value) => update({ dockMagnify: value / 10 })}
          />
        </Row>
        <Row label="Position on screen">
          <Segmented
            options={[
              { value: 'left', label: 'Left' },
              { value: 'bottom', label: 'Bottom' },
              { value: 'right', label: 'Right' },
            ]}
            value={settings.dockPosition}
            onChange={(value) => update({ dockPosition: value })}
          />
        </Row>
        <Row
          label="Automatically hide and show the Dock"
          description="Move the pointer to the edge of the screen to show the Dock"
        >
          <Toggle
            checked={settings.dockAutohide}
            onChange={(value) => update({ dockAutohide: value })}
            label="Automatically hide and show the Dock"
          />
        </Row>
        <Row label="Show indicators for open applications">
          <Toggle
            checked={settings.dockIndicators}
            onChange={(value) => update({ dockIndicators: value })}
            label="Show indicators for open applications"
          />
        </Row>
      </Group>

      <p className="mx-5 mt-3 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">
        Changes to the Dock apply immediately. Wallpapers can be changed from the Wallpaper pane.
      </p>
    </div>
  );
}
