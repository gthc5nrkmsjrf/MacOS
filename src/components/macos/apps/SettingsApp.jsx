import { useEffect, useState } from 'react';
import WindowHeader from '../WindowHeader';
import SettingsSidebar from './settings/SettingsSidebar';
import WifiPane from './settings/WifiPane';
import BluetoothPane from './settings/BluetoothPane';
import SoundPane from './settings/SoundPane';
import GeneralPane from './settings/GeneralPane';
import AppearancePane from './settings/AppearancePane';
import DockPane from './settings/DockPane';
import DisplaysPane from './settings/DisplaysPane';
import WallpaperPane from './settings/WallpaperPane';
import PrivacyPane from './settings/PrivacyPane';
import AboutPane from './settings/AboutPane';

const PANES = {
  wifi: WifiPane,
  bluetooth: BluetoothPane,
  sound: SoundPane,
  general: GeneralPane,
  appearance: AppearancePane,
  dock: DockPane,
  displays: DisplaysPane,
  wallpaper: WallpaperPane,
  privacy: PrivacyPane,
  about: AboutPane,
};

export default function SettingsApp({ controls, startPane = 'appearance' }) {
  const [pane, setPane] = useState(PANES[startPane] ? startPane : 'appearance');
  const Pane = PANES[pane] || AppearancePane;

  useEffect(() => {
    if (startPane && PANES[startPane]) setPane(startPane);
  }, [startPane]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      >
        <div className="flex-1 text-center text-[13px] font-semibold">System Settings</div>
      </WindowHeader>

      <div className="flex min-h-0 flex-1">
        <SettingsSidebar current={pane} onSelect={setPane} />
        <div className="min-w-0 flex-1 overflow-y-auto pb-6 mac-scroll">
          <Pane onNavigatePane={setPane} />
        </div>
      </div>
    </div>
  );
}
