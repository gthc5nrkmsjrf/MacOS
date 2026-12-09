import { useCallback, useMemo, useState } from 'react';

const SIZES = {
  finder: { w: 900, h: 560, title: 'Recents' },
  safari: { w: 1020, h: 660, title: 'Start Page' },
  terminal: { w: 640, h: 400, title: 'sequoia — zsh — 80×24' },
  notes: { w: 720, h: 470, title: 'Notes' },
  messages: { w: 720, h: 500, title: 'Messages' },
  facetime: { w: 680, h: 480, title: 'FaceTime' },
  settings: { w: 800, h: 545, title: 'System Settings' },
  about: { w: 440, h: 330, title: 'About This Mac' },
  trash: { w: 540, h: 380, title: 'Trash' },
  calculator: { w: 390, h: 500, title: 'Calculator' },
  calendar: { w: 940, h: 620, title: 'Calendar' },
  photos: { w: 980, h: 640, title: 'Photos' },
  appstore: { w: 940, h: 620, title: 'App Store' },
  stocks: { w: 760, h: 540, title: 'Stocks' },
  weather: { w: 820, h: 600, title: 'Weather' },
  reminders: { w: 860, h: 580, title: 'Reminders' },
  maps: { w: 980, h: 640, title: 'Maps' },
  shortcuts: { w: 900, h: 600, title: 'Shortcuts' },
  xcode: { w: 1040, h: 680, title: 'Xcode' },
  developer: { w: 900, h: 600, title: 'Apple Developer' },
  phone: { w: 400, h: 700, title: 'iPhone Mirroring' },
};

const SINGLE_INSTANCE = [
  'settings',
  'about',
  'trash',
  'calculator',
  'calendar',
  'photos',
  'appstore',
  'stocks',
  'weather',
  'reminders',
  'maps',
  'shortcuts',
  'xcode',
  'developer',
  'phone',
];

let uid = 0;
let topZ = 20;

function createWindow(app, index, payload) {
  const size = SIZES[app] || { w: 640, h: 440, title: app };
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight;
  const w = Math.min(size.w, Math.max(320, vw - 40));
  const h = Math.min(size.h, Math.max(280, vh - 150));
  const offset = index * 26;
  return {
    id: `win-${++uid}`,
    app,
    title: size.title,
    payload: payload || {},
    x: Math.max(12, Math.round((vw - w) / 2) + offset),
    y: Math.max(40, Math.round((vh - h) / 2) - 26 + offset),
    w,
    h,
    z: ++topZ,
    minimized: false,
    maximized: false,
  };
}

export default function useMacWindows(initialApps = ['safari']) {
  const start = useMemo(() => initialApps.map((app, i) => createWindow(app, i)), []);
  const [windows, setWindows] = useState(start);
  const [focusedId, setFocusedId] = useState(start[0]?.id ?? null);

  const focus = useCallback((id) => {
    setFocusedId(id);
    setWindows((ws) =>
      ws.some((w) => w.id === id)
        ? ws.map((w) => (w.id === id ? { ...w, z: ++topZ, minimized: false } : w))
        : ws,
    );
  }, []);

  const open = useCallback(
    (app, payload) => {
      const existing = windows.find((w) => w.app === app);
      const focusOnly = app === 'finder' && existing && !payload;
      if (existing && (focusOnly || SINGLE_INSTANCE.includes(app) || existing.minimized)) {
        setFocusedId(existing.id);
        setWindows((ws) =>
          ws.map((w) =>
            w.id === existing.id
              ? { ...w, z: ++topZ, minimized: false, payload: payload || w.payload }
              : w,
          ),
        );
        return existing.id;
      }
      const win = createWindow(app, windows.length, payload);
      setWindows((ws) => [...ws, win]);
      setFocusedId(win.id);
      return win.id;
    },
    [windows],
  );

  const close = useCallback((id) => {
    setWindows((ws) => ws.filter((w) => w.id !== id));
    setFocusedId((current) => (current === id ? null : current));
  }, []);

  const minimize = useCallback((id) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  }, []);

  const zoom = useCallback((id) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)));
  }, []);

  const setBounds = useCallback((id, patch) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const setTitle = useCallback((id, title) => {
    setWindows((ws) =>
      ws.some((w) => w.id === id && w.title !== title)
        ? ws.map((w) => (w.id === id ? { ...w, title } : w))
        : ws,
    );
  }, []);

  const blur = useCallback(() => setFocusedId(null), []);

  const focusedWindow = windows.find((w) => w.id === focusedId) || null;
  const activeApp = focusedWindow?.app || 'finder';

  return {
    windows,
    focusedId,
    focusedWindow,
    activeApp,
    open,
    close,
    minimize,
    zoom,
    setBounds,
    setTitle,
    focus,
    blur,
  };
}
