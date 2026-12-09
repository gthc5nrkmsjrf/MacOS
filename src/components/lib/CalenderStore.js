import { useEffect, useState } from 'react';

const STORAGE_KEY = 'macos.calendar.v1';

export const CALENDARS = [
  { id: 'personal', name: 'Personal', color: '#0A84FF' },
  { id: 'work', name: 'Work', color: '#FF9F0A' },
  { id: 'family', name: 'Family', color: '#30D158' },
  { id: 'birthdays', name: 'Birthdays', color: '#BF5AF2' },
];

function at(daysFromToday, hour, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  date.setHours(hour, minutes, 0, 0);
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function seed() {
  return {
    events: [
      {
        id: 'e1',
        calendarId: 'work',
        title: 'Design review',
        start: at(0, 10),
        end: at(0, 11),
        location: 'Studio 2',
        notes: 'Bring the new window chrome mockups.',
      },
      {
        id: 'e2',
        calendarId: 'personal',
        title: 'Lunch with Sam',
        start: at(0, 12, 30),
        end: at(0, 13, 30),
        location: 'Ferry Building',
      },
      {
        id: 'e3',
        calendarId: 'family',
        title: 'Dentist appointment',
        start: at(2, 15),
        end: at(2, 16),
        location: 'Bay Dental',
      },
      {
        id: 'e4',
        calendarId: 'work',
        title: 'Sprint planning',
        start: at(1, 9),
        end: at(1, 10),
      },
      {
        id: 'e5',
        calendarId: 'birthdays',
        title: 'Maya’s birthday',
        start: at(4, 0),
        end: at(4, 23, 59),
        allDay: true,
      },
      {
        id: 'e6',
        calendarId: 'personal',
        title: 'Morning run',
        start: at(-1, 7),
        end: at(-1, 8),
        location: 'Embarcadero',
      },
    ],
    hidden: [],
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        events: Array.isArray(parsed.events) ? parsed.events : [],
        hidden: Array.isArray(parsed.hidden) ? parsed.hidden : [],
      };
    }
  } catch {
    /* ignore */
  }
  return seed();
}

let state = typeof localStorage === 'undefined' ? seed() : load();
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

export function useCalendar() {
  const [value, setValue] = useState(state);
  useEffect(() => {
    const unsubscribe = (() => {
      listeners.add(setValue);
      return () => listeners.delete(setValue);
    })();
    return unsubscribe;
  }, []);
  return value;
}

export function addEvent(event) {
  const next = { ...event, id: `e${Date.now()}` };
  commit({ ...state, events: [...state.events, next] });
  return next;
}

export function updateEvent(id, patch) {
  commit({
    ...state,
    events: state.events.map((event) => (event.id === id ? { ...event, ...patch } : event)),
  });
}

export function deleteEvent(id) {
  commit({ ...state, events: state.events.filter((event) => event.id !== id) });
}

export function toggleCalendar(id) {
  commit({
    ...state,
    hidden: state.hidden.includes(id)
      ? state.hidden.filter((entry) => entry !== id)
      : [...state.hidden, id],
  });
}

export function calendarColor(id) {
  return (CALENDARS.find((calendar) => calendar.id === id) || CALENDARS[0]).color;
}
