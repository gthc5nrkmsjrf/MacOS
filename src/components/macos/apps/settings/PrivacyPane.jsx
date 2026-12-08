import { Lock, MapPin } from 'lucide-react';
import { useMacSettings } from '@/lib/macSettings';
import { Group, PaneHeader, Row, Toggle } from './SettingsControls';

export default function PrivacyPane() {
  const [settings, update] = useMacSettings();

  return (
    <div>
      <PaneHeader
        title="Privacy & Security"
        description="Control what this Mac shares and which apps can access your data."
      />

      <Group>
        <Row
          label="Location Services"
          description="Allow apps to use your location"
          icon={
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#0A84FF]">
              <MapPin size={13} className="text-white" />
            </span>
          }
        >
          <Toggle
            checked={settings.locationServices}
            onChange={(value) => update({ locationServices: value })}
            label="Location Services"
          />
        </Row>
        <Row
          label="FileVault"
          description="Full-disk encryption protects the data on your Mac"
          icon={
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#34C759]">
              <Lock size={13} className="text-white" />
            </span>
          }
        >
          <Toggle
            checked={settings.fileVault}
            onChange={(value) => update({ fileVault: value })}
            label="FileVault"
          />
        </Row>
        <Row label="Send analytics to Apple" description="Share anonymous diagnostics and usage data">
          <Toggle
            checked={settings.analytics}
            onChange={(value) => update({ analytics: value })}
            label="Send analytics to Apple"
          />
        </Row>
      </Group>

      <div className="mx-5 mt-4 text-[11px] font-semibold text-[rgb(var(--mac-text-2))]">
        Apps with access
      </div>
      <Group footer="Apps request access the first time they need it.">
        <Row label="Camera" description="FaceTime" />
        <Row label="Microphone" description="FaceTime, Messages" />
        <Row label="Files and Folders" description="Finder, Terminal" />
        <Row label="Screen Recording" description="No apps" />
      </Group>
    </div>
  );
}
