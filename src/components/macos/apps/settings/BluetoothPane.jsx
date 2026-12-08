import { useState } from 'react';
import { Bluetooth, Headphones, Keyboard, Mouse } from 'lucide-react';
import { useMacSettings } from '@/lib/macSettings';
import { ActionButton, Group, PaneHeader, Row, Toggle } from './SettingsControls';

const DEVICES = [
  { id: 'mouse', name: 'Magic Mouse', icon: Mouse, connected: true, battery: 84 },
  { id: 'airpods', name: 'AirPods Pro', icon: Headphones, connected: true, battery: 62 },
  { id: 'keyboard', name: 'Magic Keyboard', icon: Keyboard, connected: false, battery: 91 },
];

export default function BluetoothPane() {
  const [settings, update] = useMacSettings();
  const [connected, setConnected] = useState(() =>
    Object.fromEntries(DEVICES.map((device) => [device.id, device.connected])),
  );

  return (
    <div>
      <PaneHeader title="Bluetooth" description="Connect wireless keyboards, mice, headphones and more." />

      <Group>
        <Row
          label="Bluetooth"
          description={settings.bluetooth ? 'Now discoverable as “MacBook Pro”' : 'Bluetooth is off'}
          icon={
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#0A84FF]">
              <Bluetooth size={13} className="text-white" />
            </span>
          }
        >
          <Toggle
            checked={settings.bluetooth}
            onChange={(value) => update({ bluetooth: value })}
            label="Bluetooth"
          />
        </Row>
      </Group>

      {settings.bluetooth && (
        <>
          <div className="mx-5 mt-4 text-[11px] font-semibold text-[rgb(var(--mac-text-2))]">
            My Devices
          </div>
          <Group footer="Devices stay connected while they are in range and powered on.">
            {DEVICES.map((device) => {
              const Icon = device.icon;
              const isConnected = connected[device.id];
              return (
                <Row
                  key={device.id}
                  label={device.name}
                  description={isConnected ? `Connected · ${device.battery}%` : 'Not Connected'}
                  icon={
                    <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[var(--mac-hover)]">
                      <Icon size={13} className="text-[rgb(var(--mac-text-2))]" />
                    </span>
                  }
                >
                  <ActionButton
                    onClick={() =>
                      setConnected((current) => ({ ...current, [device.id]: !current[device.id] }))
                    }
                  >
                    {isConnected ? 'Disconnect' : 'Connect'}
                  </ActionButton>
                </Row>
              );
            })}
          </Group>
        </>
      )}
    </div>
  );
}
