import { useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { useMacSettings } from '@/lib/macSettings';
import { ActionButton, Group, PaneHeader, Row, Select, Slider } from './SettingsControls';

const OUTPUTS = ['MacBook Pro Speakers', 'AirPods Pro', 'Studio Display Speakers'];
const ALERTS = ['Boop', 'Breeze', 'Bubble', 'Crystal', 'Funk', 'Jump', 'Ping', 'Sonar'];

function beep(volume) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 880;
    gain.gain.value = (volume / 100) * 0.14;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.16);
  } catch {
    /* audio unavailable */
  }
}

export default function SoundPane() {
  const [settings, update] = useMacSettings();
  const [output, setOutput] = useState(OUTPUTS[0]);
  const [alert, setAlert] = useState('Boop');

  return (
    <div>
      <PaneHeader title="Sound" description="Set the output volume and choose alert sounds." />

      <Group>
        <Row
          label="Output volume"
          icon={
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#FF375F]">
              <Volume2 size={13} className="text-white" />
            </span>
          }
        >
          <div className="flex items-center gap-3">
            <Slider
              value={settings.muted ? 0 : settings.volume}
              onChange={(value) => update({ volume: value, muted: value === 0 })}
            />
            <span className="w-[28px] shrink-0 text-right text-[11px] tabular-nums text-[rgb(var(--mac-text-2))]">
              {settings.muted ? '0' : settings.volume}
            </span>
          </div>
        </Row>
        <Row label="Mute">
          <input
            type="checkbox"
            checked={settings.muted}
            onChange={(event) => update({ muted: event.target.checked })}
            style={{ accentColor: 'var(--mac-accent)' }}
            className="h-[13px] w-[13px] cursor-pointer"
          />
        </Row>
      </Group>

      <Group footer="Alert sounds play through the selected output device.">
        <Row label="Alert sound">
          <div className="flex items-center gap-2">
            <Select
              value={alert}
              onChange={setAlert}
              options={ALERTS.map((name) => ({ value: name, label: name }))}
            />
            <ActionButton onClick={() => beep(settings.muted ? 0 : settings.volume)}>Play</ActionButton>
          </div>
        </Row>
        <Row label="Alert volume">
          <Slider
            value={settings.muted ? 0 : settings.volume}
            onChange={(value) => update({ volume: value, muted: value === 0 })}
          />
        </Row>
      </Group>

      <Group>
        {OUTPUTS.map((device) => (
          <Row key={device} label={device} description={device === OUTPUTS[0] ? 'Built-in' : 'Bluetooth'}>
            <div className="flex items-center gap-2">
              {output === device && <Check size={13} className="text-[var(--mac-accent)]" />}
              <ActionButton onClick={() => setOutput(device)}>Use</ActionButton>
            </div>
          </Row>
        ))}
      </Group>
    </div>
  );
}
