import { useEffect, useState } from 'react';

export const APP_LIST = [
  { id: 'finder', name: 'Finder', kind: 'system' },
  { id: 'safari', name: 'Safari' },
  { id: 'messages', name: 'Messages' },
  { id: 'facetime', name: 'FaceTime' },
  { id: 'notes', name: 'Notes' },
  { id: 'reminders', name: 'Reminders' },
  { id: 'maps', name: 'Maps' },
  { id: 'shortcuts', name: 'Shortcuts' },
  { id: 'xcode', name: 'Xcode' },
  { id: 'developer', name: 'Apple Developer' },
  { id: 'phone', name: 'iPhone Mirroring' },
  { id: 'terminal', name: 'Terminal' },
  { id: 'calculator', name: 'Calculator' },
  { id: 'calendar', name: 'Calendar' },
  { id: 'photos', name: 'Photos' },
  { id: 'appstore', name: 'App Store' },
  { id: 'stocks', name: 'Stocks', store: true },
  { id: 'weather', name: 'Weather', store: true },
  { id: 'settings', name: 'System Settings', kind: 'system' },
  { id: 'trash', name: 'Trash', kind: 'system' },
];

const STORAGE_KEY = 'macos.apps.v1';
const DEFAULT_INSTALLED = APP_LIST.filter((app) => !app.store).map((app) => app.id);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const saved = Array.isArray(parsed.installed) ? parsed.installed : [];
      return {
        installed: Array.from(new Set([...saved, ...DEFAULT_INSTALLED])),
        thirdParty: Array.isArray(parsed.thirdParty) ? parsed.thirdParty : [],
      };
    }
  } catch {
    /* ignore */
  }
  return { installed: DEFAULT_INSTALLED, thirdParty: [] };
}

let state =
  typeof localStorage === 'undefined'
    ? { installed: DEFAULT_INSTALLED, thirdParty: [] }
    : load();
const listeners = new Set();

function commit(next) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener(state));
}

export function getAppsState() {
  return state;
}

export function subscribeApps(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isInstalled(id) {
  return state.installed.includes(id);
}

export function installApp(id) {
  if (state.installed.includes(id)) return;
  commit({ ...state, installed: [...state.installed, id] });
}

export function installThirdParty(entry) {
  const id = `third-${Date.now()}`;
  commit({
    ...state,
    thirdParty: [{ ...entry, id, installedAt: new Date().toISOString() }, ...state.thirdParty],
  });
  return id;
}

export function removeThirdParty(id) {
  commit({ ...state, thirdParty: state.thirdParty.filter((entry) => entry.id !== id) });
}

export function useApps() {
  const [value, setValue] = useState(state);
  useEffect(() => subscribeApps(setValue), []);
  return value;
}

export const APP_NAMES = APP_LIST.reduce(
  (acc, app) => ({ ...acc, [app.id]: app.name }),
  { launchpad: 'Launchpad', about: 'About This Mac' },
);

export function appName(id) {
  return APP_NAMES[id] || state.thirdParty.find((entry) => entry.id === id)?.name || 'Finder';
}
