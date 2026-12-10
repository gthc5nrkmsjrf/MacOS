import { useEffect, useState } from 'react';
import { addReminder } from '@/lib/remindersStore';
import { addEvent } from '@/lib/calendarStore';
import { getSettings, updateSettings } from '@/lib/macSettings';
import { appName, installApp } from '@/lib/apps';

const STORAGE_KEY = 'macos.shortcuts.v1';

export const COLORS = ['#0A84FF', '#BF5AF2', '#FF9F0A', '#30D158', '#FF375F', '#5E5CE6'];

export const GLYPHS = ['bolt', 'wand', 'sun', 'moon', 'bell', 'calendar', 'terminal', 'camera'];

export const ACTION_TYPES = [
  { type: 'open-app', label: 'Open App', valueLabel: 'App' },
  { type: 'add-reminder', label: 'Add Reminder', valueLabel: 'Reminder title' },
  { type: 'add-event', label: 'Add Calendar Event', valueLabel: 'Event title' },
  { type: 'set-wallpaper', label: 'Set Wallpaper', valueLabel: 'Wallpaper' },
  { type: 'toggle-appearance', label: 'Toggle Dark Mode' },
  { type: 'install-app', label: 'Install App', valueLabel: 'App' },
];

export const APP_CHOICES = [
  { id: 'safari', name: 'Safari' },
  { id: 'calendar', name: 'Calendar' },
  { id: 'reminders', name: 'Reminders' },
  { id: 'photos', name: 'Photos' },
  { id: 'notes', name: 'Notes' },
  { id: 'maps', name: 'Maps' },
  { id: 'calculator', name: 'Calculator' },
  { id: 'xcode', name: 'Xcode' },
  { id: 'appstore', name: 'App Store' },
  { id: 'finder', name: 'Finder' },
];

export const WALLPAPER_CHOICES = [
  { id: 'tahoe', name: 'Tahoe' },
  { id: 'sequoia', name: 'Sequoia' },
  { id: 'sunset', name: 'Sunset' },
  { id: 'ocean', name: 'Ocean' },
  { id: 'forest', name: 'Forest' },
  { id: 'graphite', name: 'Graphite' },
];

export const INSTALL_CHOICES = [
  { id: 'stocks', name: 'Stocks' },
  { id: 'weather', name: 'Weather' },
];

function seed() {
  return [
    {
      id: 's1',
      name: 'Start My Day',
      color: '#FF9F0A',
      glyph: 'sun',
      actions: [
        { type: 'open-app', value: 'calendar' },
        { type: 'add-reminder', value: 'Review today' },
        { type: 'add-event', value: 'Focus block' },
      ],
    },
    {
      id: 's2',
      name: 'Focus Mode',
      color: '#5E5CE6',
      glyph: 'moon',
      actions: [{ type: 'set-wallpaper', value: 'sequoia-night' }, { type: 'toggle-appearance' }],
    },
    {
      id: 's3',
      name: 'Build and Ship',
      color: '#0A84FF',
      glyph: 'bolt',
      actions: [
        { type: 'open-app', value: 'xcode' },
        { type: 'add-reminder', value: 'Run the build' },
      ],
    },
    {
      id: 's4',
      name: 'Snap a Photo',
      color: '#FF375F',
      glyph: 'camera',
      actions: [{ type: 'open-app', value: 'photos' }],
    },
  ];
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return seed();
}

let items = typeof localStorage === 'undefined' ? seed() : load();
const listeners = new Set();

function commit(next) {
  items = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener(items));
}

export function useShortcuts() {
  const [value, setValue] = useState(items);
  useEffect(() => {
    listeners.add(setValue);
    return () => listeners.delete(setValue);
  }, []);
  return value;
}

export function addShortcut(shortcut) {
  const next = { ...shortcut, id: `s${Date.now()}` };
  commit([...items, next]);
  return next;
}

export function updateShortcut(id, patch) {
  commit(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
}

export function deleteShortcut(id) {
  commit(items.filter((item) => item.id !== id));
}

function stamp(date) {
  const pad = (part) => String(part).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function runShortcut(shortcut, system = {}) {
  const log = [];
  shortcut.actions.forEach((action) => {
    if (action.type === 'open-app') {
      const id = action.value || 'finder';
      system.openApp?.(id);
      log.push(`Opened ${appName(id)}`);
    } else if (action.type === 'add-reminder') {
      addReminder({ title: action.value || 'New reminder' });
      log.push('Reminder added');
    } else if (action.type === 'add-event') {
      const start = new Date();
      start.setHours(start.getHours() + 1, 0, 0, 0);
      const end = new Date(start);
      end.setHours(end.getHours() + 1);
      addEvent({
        calendarId: 'personal',
        title: action.value || 'New event',
        start: stamp(start),
        end: stamp(end),
        location: '',
        notes: 'Created by Shortcuts',
      });
      log.push('Calendar event added');
    } else if (action.type === 'set-wallpaper') {
      updateSettings({ wallpaper: action.value || 'tahoe' });
      log.push('Wallpaper changed');
    } else if (action.type === 'toggle-appearance') {
      const next = getSettings().appearance === 'dark' ? 'light' : 'dark';
      updateSettings({ appearance: next });
      log.push(next === 'dark' ? 'Dark appearance on' : 'Light appearance on');
    } else if (action.type === 'install-app') {
      installApp(action.value || 'stocks');
      log.push(`Installed ${appName(action.value || 'stocks')}`);
    }
  });
  return log;
}

export function describeAction(action) {
  const meta = ACTION_TYPES.find((entry) => entry.type === action.type);
  if (!meta) return 'Action';
  if (!action.value) return meta.label;
  const choice =
    APP_CHOICES.find((entry) => entry.id === action.value) ||
    WALLPAPER_CHOICES.find((entry) => entry.id === action.value) ||
    INSTALL_CHOICES.find((entry) => entry.id === action.value);
  return `${meta.label}: ${choice ? choice.name : action.value}`;
}
