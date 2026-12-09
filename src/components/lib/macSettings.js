import { useEffect, useState } from 'react';

const STORAGE_KEY = 'macos.settings.v2';

export const ACCENTS = [
  { id: 'blue', name: 'Blue', hex: '#0A84FF' },
  { id: 'purple', name: 'Purple', hex: '#A550A7' },
  { id: 'pink', name: 'Pink', hex: '#F74F9E' },
  { id: 'red', name: 'Red', hex: '#FF5257' },
  { id: 'orange', name: 'Orange', hex: '#F7821B' },
  { id: 'yellow', name: 'Yellow', hex: '#FFC600' },
  { id: 'green', name: 'Green', hex: '#62BA46' },
  { id: 'graphite', name: 'Graphite', hex: '#8E8E93' },
];

export const DEFAULTS = {
  appearance: 'light',
  accent: 'blue',
  wallpaper: 'tahoe',
  dockSize: 46,
  dockMagnify: 1.5,
  dockPosition: 'bottom',
  dockAutohide: false,
  dockIndicators: true,
  brightness: 100,
  volume: 65,
  muted: false,
  wifi: true,
  wifiNetwork: 'Sequoia 5G',
  bluetooth: true,
  clock24: false,
  nightShift: false,
  trueTone: true,
  fileVault: false,
  locationServices: true,
  analytics: false,
  softwareUpToDate: false,
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...DEFAULTS };
}

let state = typeof localStorage === 'undefined' ? { ...DEFAULTS } : load();
const listeners = new Set();

export function getSettings() {
  return state;
}

export function subscribeSettings(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateSettings(patch) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener(state));
}

export function useMacSettings() {
  const [settings, setSettings] = useState(state);
  useEffect(() => subscribeSettings(setSettings), []);
  return [settings, updateSettings];
}

export function accentHex(id) {
  return (ACCENTS.find((accent) => accent.id === id) || ACCENTS[0]).hex;
}

export function isDarkAppearance(appearance) {
  if (appearance === 'dark') return true;
  if (appearance === 'auto' && typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}
