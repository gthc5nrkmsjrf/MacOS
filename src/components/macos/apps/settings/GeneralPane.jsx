import { useState } from 'react';
import { useMacSettings } from '@/lib/macSettings';
import { ActionButton, Group, PaneHeader, Row, Toggle } from './SettingsControls';

const DETAILS = [
  ['Chip', 'Apple M4 Pro'],
  ['Memory', '24 GB'],
  ['Startup disk', 'Macintosh HD'],
  ['Serial number', 'C02Z4SEQUOIA'],
  ['macOS', 'Sequoia 15.6'],
];

export default function GeneralPane() {
  const [settings, update] = useMacSettings();
  const [checking, setChecking] = useState(false);

  const checkUpdates = () => {
    setChecking(true);
    window.setTimeout(() => {
      setChecking(false);
      update({ softwareUpToDate: true });
    }, 1100);
  };

  return (
    <div>
      <PaneHeader title="General" description="Software updates, storage and date & time." />

      <Group>
        {DETAILS.map(([label, value]) => (
          <Row key={label} label={label}>
            <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">{value}</span>
          </Row>
        ))}
      </Group>

      <Group footer="This Mac is set to check for updates automatically.">
        <Row
          label="Software Update"
          description={
            checking
              ? 'Checking for updates…'
              : settings.softwareUpToDate
                ? 'Your Mac is up to date — macOS Sequoia 15.6'
                : 'Automatic updates are on'
          }
        >
          <ActionButton onClick={checkUpdates} variant="primary">
            {checking ? 'Checking…' : 'Check Now'}
          </ActionButton>
        </Row>
        <Row label="Storage" description="182.4 GB available of 512 GB">
          <div className="h-[10px] w-[150px] overflow-hidden rounded-full bg-[var(--mac-hover)]">
            <div className="flex h-full w-full">
              <span className="h-full w-[22%] bg-[#0A84FF]" />
              <span className="h-full w-[9%] bg-[#5E5CE6]" />
              <span className="h-full w-[6%] bg-[#FF9F0A]" />
              <span className="h-full w-[5%] bg-[#FF375F]" />
            </div>
          </div>
        </Row>
      </Group>

      <Group>
        <Row label="24-hour time" description="Show the menu bar clock in 24-hour format">
          <Toggle
            checked={settings.clock24}
            onChange={(value) => update({ clock24: value })}
            label="24-hour time"
          />
        </Row>
        <Row label="Time zone" description="Set automatically from your current location" />
      </Group>
    </div>
  );
}
