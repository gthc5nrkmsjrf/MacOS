import { useEffect, useState } from 'react';

const STORAGE_KEY = 'macos.reminders.v1';

export const LISTS = [
  { id: 'reminders', name: 'Reminders', color: '#0A84FF' },
  { id: 'work', name: 'Work', color: '#FF9F0A' },
  { id: 'ideas', name: 'Ideas', color: '#BF5AF2' },
];

function dueIn(days, hour = 9) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

function seed() {
  return [
    {
      id: 'r1',
      listId: 'reminders',
      title: 'Try the new Tahoe wallpaper',
      notes: 'Liquid glass everywhere.',
      due: dueIn(0),
      completed: false,
      flagged: true,
    },
    {
      id: 'r2',
      listId: 'reminders',
      title: 'Install app updates from the App Store',
      due: dueIn(1),
      completed: false,
    },
    {
      id: 'r3',
      listId: 'work',
      title: 'Ship the Shortcuts automation',
      notes: 'Connect Reminders, Calendar and the desktop.',
      due: dueIn(2),
      completed: false,
    },
    {
      id: 'r4',
      listId: 'ideas',
      title: 'Design the virtual iPhone home screen',
      due: null,
      completed: false,
    },
    {
      id: 'r5',
      listId: 'reminders',
      title: 'Back up the filesystem',
      due: dueIn(-1),
      completed: true,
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

export function useReminders() {
  const [value, setValue] = useState(items);
  useEffect(() => {
    listeners.add(setValue);
    return () => listeners.delete(setValue);
  }, []);
  return value;
}

export function addReminder({ title, listId = 'reminders', due = null, notes = '' }) {
  const reminder = {
    id: `r${Date.now()}`,
    listId,
    title: title.trim() || 'New Reminder',
    notes,
    due,
    completed: false,
    flagged: false,
  };
  commit([reminder, ...items]);
  return reminder;
}

export function updateReminder(id, patch) {
  commit(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
}

export function toggleReminder(id) {
  commit(items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
}

export function deleteReminder(id) {
  commit(items.filter((item) => item.id !== id));
}

export function formatDue(value) {
  if (!value) return '';
  const date = new Date(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const days = Math.round((target - today) / 86400000);
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (days === 0) return `Today ${time}`;
  if (days === 1) return `Tomorrow ${time}`;
  if (days === -1) return `Yesterday ${time}`;
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function toInputValue(value) {
  if (!value) return '';
  const date = new Date(value);
  const pad = (part) => String(part).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
