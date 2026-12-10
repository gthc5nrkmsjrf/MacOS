import { useEffect, useState } from 'react';

const STORAGE_KEY = 'macos.photos.v1';
const MAX_PHOTOS = 16;

const SEED_PHOTOS = [
  {
    id: 'p1',
    url: 'https://media.base44.com/images/public/6afc775ef027514c98a226db/7f0cd107a90242f4303f269df5e00279_generated_image.png',
    title: 'Yosemite Valley',
    createdAt: '2026-11-18T16:24:00',
    favorite: true,
  },
  {
    id: 'p2',
    url: 'https://media.base44.com/images/public/6afc775ef027514c98a226db/9887e781c8134cf63f4d1d94f48a288a_generated_image.png',
    title: 'Lake Tahoe',
    createdAt: '2026-11-21T09:12:00',
    favorite: false,
  },
  {
    id: 'p3',
    url: 'https://media.base44.com/images/public/6afc775ef027514c98a226db/43c353b804a9a770e47c5b3e965e6f55_generated_image.png',
    title: 'San Francisco at dusk',
    createdAt: '2026-11-29T18:47:00',
    favorite: true,
  },
  {
    id: 'p4',
    url: 'https://media.base44.com/images/public/6afc775ef027514c98a226db/a9bfe3b52b6c6ceca3e2b3811be0b511_generated_image.png',
    title: 'Desert dunes',
    createdAt: '2026-12-02T17:05:00',
    favorite: false,
  },
];

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    /* ignore */
  }
  return SEED_PHOTOS;
}

let state = typeof localStorage === 'undefined' ? SEED_PHOTOS : load();
const listeners = new Set();

function commit(next) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full: keep the in-memory library */
  }
  listeners.forEach((listener) => listener(state));
}

export function usePhotos() {
  const [value, setValue] = useState(state);
  useEffect(() => {
    listeners.add(setValue);
    return () => listeners.delete(setValue);
  }, []);
  return value;
}

export function addPhoto(url, title = 'Untitled') {
  const photo = {
    id: `p${Date.now()}`,
    url,
    title,
    createdAt: new Date().toISOString(),
    favorite: false,
  };
  commit([photo, ...state].slice(0, MAX_PHOTOS));
  return photo;
}

export function toggleFavorite(id) {
  commit(state.map((photo) => (photo.id === id ? { ...photo, favorite: !photo.favorite } : photo)));
}

export function deletePhoto(id) {
  commit(state.filter((photo) => photo.id !== id));
}
