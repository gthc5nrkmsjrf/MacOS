import { useState } from 'react';
import { Check, Lock, Wifi } from 'lucide-react';
import { useMacSettings } from '@/lib/macSettings';
import { ActionButton, Group, PaneHeader, Row, Toggle } from './SettingsControls';
import { cn } from '@/lib/utils';

const NETWORKS = [
  { name: 'Students', secure: true, strength: 3 },
  { name: 'Staff', secure: true, strength: 3 },
  { name: 'Admin', secure: true, strength: 2 },
  { name: 'Shotts', secure: true, strength: 1 },
  { name: 'Guest', secure: true, strength: 1 },
  { name: 'gwifi', secure: true, strength: 1 },
  { name: 'Michael2o13', secure: true, strength: 1 },
];

function Bars({ strength, active }) {
  return (
    <span className="flex items-end gap-[2px]">
      {[1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={cn('w-[3px] rounded-sm', active ? 'bg-[var(--mac-accent)]' : 'bg-[rgb(var(--mac-text-3))]')}
          style={{ height: 4 + bar * 3, opacity: bar <= strength ? 1 : 0.3 }}
        />
      ))}
    </span>
  );
}

export default function WifiPane() {
  const [settings, update] = useMacSettings();
  const [other, setOther] = useState(false);

  return (
    <div>
      <PaneHeader
        title="Wi-Fi"
        description="Choose a wireless network and manage known networks."
      />

      <Group>
        <Row
          label="Wi-Fi"
          description={settings.wifi ? `Connected to ${settings.wifiNetwork}` : 'Turn on Wi-Fi to join a network'}
          icon={<span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#0A84FF]"><Wifi size={13} className="text-white" /></span>}
        >
          <Toggle
            checked={settings.wifi}
            onChange={(value) => update({ wifi: value })}
            label="Wi-Fi"
          />
        </Row>
      </Group>

      {settings.wifi && (
        <>
          <div className="mx-5 mt-4 text-[11px] font-semibold text-[rgb(var(--mac-text-2))]">
            Known Networks
          </div>
          <Group>
            {NETWORKS.map((network) => {
              const connected = settings.wifiNetwork === network.name;
              return (
                <Row
                  key={network.name}
                  label={
                    <span className="flex items-center gap-1.5">
                      {network.name}
                      {network.secure && <Lock size={9} className="text-[rgb(var(--mac-text-3))]" />}
                    </span>
                  }
                >
                  <div className="flex items-center gap-3">
                    <Bars strength={network.strength} active={connected} />
                    {connected ? (
                      <span className="flex items-center gap-1 text-[11px] text-[rgb(var(--mac-text-2))]">
                        <Check size={12} /> Connected
                      </span>
                    ) : (
                      <ActionButton onClick={() => update({ wifiNetwork: network.name, wifi: true })}>
                        Join
                      </ActionButton>
                    )}
                  </div>
                </Row>
              );
            })}
          </Group>

          <Group footer="Networks you join are remembered and joined automatically.">
            <Row label="Other networks…">
              <ActionButton onClick={() => setOther((value) => !value)}>
                {other ? 'Hide' : 'Show'}
              </ActionButton>
            </Row>
            {other &&
              ['Café Wi-Fi', 'Airport Free Wi-Fi', 'Printer Setup'].map((name) => (
                <Row key={name} label={name} description="Not secured">
                  <ActionButton onClick={() => update({ wifiNetwork: name, wifi: true })}>
                    Join
                  </ActionButton>
                </Row>
              ))}
          </Group>
        </>
      )}
    </div>
  );
}
