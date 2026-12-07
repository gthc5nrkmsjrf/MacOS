import { useEffect, useRef, useState } from 'react';
import { Check, Compass, Download, LayoutGrid, Search, Upload } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import AppIcon from '../AppIcon';
import InstallerSheet from './appstore/InstallerSheet';
import {
  APP_LIST,
  appName,
  getAppsState,
  installApp,
  installThirdParty,
  useApps,
} from '@/lib/apps';
import { cn } from '@/lib/utils';

const STORE_APPS = [
  {
    id: 'stocks',
    name: 'Stocks',
    tagline: 'Markets at a glance',
    category: 'Finance',
    size: '12.4 MB',
    accent: 'linear-gradient(135deg, #0B1220 0%, #1C3350 100%)',
    blurb: 'Follow your watchlist with live prices, charts and daily moves.',
  },
  {
    id: 'weather',
    name: 'Weather',
    tagline: 'Forecasts, hour by hour',
    category: 'Weather',
    size: '18.2 MB',
    accent: 'linear-gradient(135deg, #1668D8 0%, #6FC4FF 100%)',
    blurb: 'Current conditions, hourly and 10-day forecasts in one view.',
  },
];

const KNOWN_APPS = {
  calculator: 'calculator',
  calendar: 'calendar',
  photos: 'photos',
  'app store': 'appstore',
  appstore: 'appstore',
  safari: 'safari',
  notes: 'notes',
  terminal: 'terminal',
  messages: 'messages',
  facetime: 'facetime',
  stocks: 'stocks',
  weather: 'weather',
  'system settings': 'settings',
  settings: 'settings',
};

const TABS = [
  { id: 'discover', name: 'Discover', icon: Compass },
  { id: 'apps', name: 'Apps', icon: LayoutGrid },
  { id: 'updates', name: 'Updates', icon: Download },
];

export default function AppStoreApp({ controls, onOpen }) {
  const { installed } = useApps();
  const [tab, setTab] = useState('discover');
  const [query, setQuery] = useState('');
  const [installing, setInstalling] = useState({});
  const [pkg, setPkg] = useState(null);
  const timers = useRef({});
  const fileRef = useRef(null);

  useEffect(
    () => () => {
      Object.values(timers.current).forEach((timer) => window.clearInterval(timer));
    },
    [],
  );

  const startInstall = (app) => {
    if (installed.includes(app.id) || installing[app.id] !== undefined) return;
    let progress = 6;
    setInstalling((current) => ({ ...current, [app.id]: progress }));
    timers.current[app.id] = window.setInterval(() => {
      progress = Math.min(100, progress + 7);
      if (progress >= 100) {
        window.clearInterval(timers.current[app.id]);
        delete timers.current[app.id];
        installApp(app.id);
        setInstalling((current) => {
          const next = { ...current };
          delete next[app.id];
          return next;
        });
        return;
      }
      setInstalling((current) => ({ ...current, [app.id]: progress }));
    }, 90);
  };

  const term = query.trim().toLowerCase();
  const storeApps = STORE_APPS.filter(
    (app) => !term || app.name.toLowerCase().includes(term) || app.category.toLowerCase().includes(term),
  );
  const builtIns = APP_LIST.filter(
    (app) =>
      app.kind !== 'system' &&
      !app.store &&
      app.id !== 'trash' &&
      app.id !== 'appstore' &&
      installed.includes(app.id) &&
      (!term || app.name.toLowerCase().includes(term)),
  );

  const pickFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const match = file.name.match(/\.(dmg|app|pkg)$/i);
    const ext = match ? match[1].toLowerCase() : 'app';
    const name = file.name.replace(/\.(dmg|app|pkg)$/i, '');
    setPkg({
      name,
      ext,
      source: file.name,
      size: file.size,
      known: KNOWN_APPS[name.trim().toLowerCase()] || null,
    });
  };

  const completeInstall = () => {
    if (!pkg) return null;
    if (pkg.known) {
      installApp(pkg.known);
      return { appId: pkg.known, name: appName(pkg.known) };
    }
    const id = installThirdParty({
      name: pkg.name,
      kind: pkg.ext === 'pkg' ? 'Installer Package' : pkg.ext === 'dmg' ? 'Disk Image' : 'Application',
      source: pkg.source,
      size: pkg.size,
    });
    return { id, name: pkg.name };
  };

  const openResult = (result) => {
    if (!result) return;
    if (result.appId) onOpen(result.appId);
    else {
      const entry = getAppsState().thirdParty.find((item) => item.id === result.id);
      onOpen(result.id, { entry });
    }
    setPkg(null);
  };

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      >
        <div
          className="flex h-6 flex-1 items-center gap-1.5 rounded-md bg-[var(--mac-hover)] px-2"
          data-nodrag
        >
          <Search size={11} className="text-[rgb(var(--mac-text-3))]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search apps"
            className="w-full bg-transparent text-[11.5px] text-[rgb(var(--mac-text))] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
          />
        </div>
      </WindowHeader>

      <input
        ref={fileRef}
        type="file"
        accept=".dmg,.app,.pkg"
        className="hidden"
        onChange={pickFile}
      />

      <div className="flex min-h-0 flex-1">
        <aside className="tahoe-pane hidden w-[158px] shrink-0 flex-col gap-1 overflow-y-auto border-r border-[var(--mac-border)] p-2 mac-scroll sm:flex">
          {TABS.map((entry) => {
            const Icon = entry.icon;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setTab(entry.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-[6px] px-1.5 py-[5px] text-left transition',
                  tab === entry.id ? 'bg-[var(--mac-select)]' : 'hover:bg-[var(--mac-hover)]',
                )}
              >
                <Icon size={12} className="text-[rgb(var(--mac-text-2))]" />
                <span className="text-[12px] text-[rgb(var(--mac-text))]">{entry.name}</span>
              </button>
            );
          })}

          <div className="mt-auto pt-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-1.5 rounded-[8px] border border-[var(--mac-border)] px-2 py-[6px] text-[10.5px] font-medium text-[rgb(var(--mac-text))] hover:bg-[var(--mac-hover)]"
            >
              <Upload size={11} /> Install from File…
            </button>
            <div className="mt-1.5 px-1 text-[9px] leading-snug text-[rgb(var(--mac-text-3))]">
              Accepts .dmg, .app and .pkg
            </div>
          </div>
        </aside>

        <div className="min-h-0 flex-1 overflow-y-auto p-3 mac-scroll">
          {tab === 'discover' && (
            <>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[13px] font-semibold text-[rgb(var(--mac-text))]">
                  Discover
                </span>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="rounded-[7px] bg-[var(--mac-hover)] px-2 py-[4px] text-[10.5px] text-[rgb(var(--mac-text))] sm:hidden"
                >
                  Install from File
                </button>
              </div>

              <div className="mb-3 grid gap-2 sm:grid-cols-2">
                {storeApps.map((app) => {
                  const isInstalled = installed.includes(app.id);
                  const progress = installing[app.id];
                  return (
                    <div
                      key={app.id}
                      className="relative overflow-hidden rounded-[14px] p-3 text-white shadow-sm"
                      style={{ backgroundImage: app.accent }}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="h-11 w-11 shrink-0 drop-shadow">
                          <AppIcon app={app.id} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-semibold">{app.name}</div>
                          <div className="truncate text-[10.5px] text-white/70">{app.tagline}</div>
                        </div>
                      </div>
                      <p className="mt-2 line-clamp-2 text-[10.5px] leading-snug text-white/80">
                        {app.blurb}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        {progress !== undefined ? (
                          <div className="h-[18px] w-[52px] overflow-hidden rounded-full bg-white/25">
                            <div
                              className="h-full rounded-full bg-white"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        ) : isInstalled ? (
                          <button
                            type="button"
                            onClick={() => onOpen(app.id)}
                            className="rounded-full bg-white/25 px-3 py-[3px] text-[11px] font-semibold backdrop-blur hover:bg-white/35"
                          >
                            Open
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => startInstall(app)}
                            className="rounded-full bg-white px-3 py-[3px] text-[11px] font-semibold text-black hover:brightness-95"
                          >
                            Get
                          </button>
                        )}
                        <span className="ml-auto text-[9.5px] text-white/60">
                          {app.category} · {app.size}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mb-2 text-[12px] font-semibold text-[rgb(var(--mac-text))]">
                Built-in apps
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {builtIns.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center gap-2 rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] px-2 py-1.5"
                  >
                    <span className="h-7 w-7 shrink-0">
                      <AppIcon app={app.id} />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium text-[rgb(var(--mac-text))]">
                      {app.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpen(app.id)}
                      className="rounded-full bg-[var(--mac-hover)] px-2 py-[2px] text-[10px] font-semibold text-[rgb(var(--mac-text))]"
                    >
                      Open
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'apps' && (
            <>
              <div className="mb-2 text-[13px] font-semibold text-[rgb(var(--mac-text))]">Apps</div>
              <div className="flex flex-col gap-1">
                {storeApps.map((app) => {
                  const isInstalled = installed.includes(app.id);
                  const progress = installing[app.id];
                  return (
                    <div
                      key={app.id}
                      className="flex items-center gap-2.5 rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] px-2.5 py-2"
                    >
                      <span className="h-9 w-9 shrink-0">
                        <AppIcon app={app.id} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[12px] font-medium text-[rgb(var(--mac-text))]">
                          {app.name}
                        </div>
                        <div className="truncate text-[10px] text-[rgb(var(--mac-text-3))]">
                          {app.tagline} · {app.size}
                        </div>
                      </div>
                      {progress !== undefined ? (
                        <div className="h-[18px] w-[52px] overflow-hidden rounded-full bg-[var(--mac-hover)]">
                          <div
                            className="h-full bg-[var(--mac-accent)]"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      ) : isInstalled ? (
                        <button
                          type="button"
                          onClick={() => onOpen(app.id)}
                          className="rounded-full bg-[var(--mac-hover)] px-3 py-[3px] text-[11px] font-semibold text-[rgb(var(--mac-text))]"
                        >
                          Open
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startInstall(app)}
                          className="rounded-full bg-[var(--mac-accent)] px-3 py-[3px] text-[11px] font-semibold text-white"
                        >
                          Get
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {!storeApps.length && (
                <div className="py-6 text-center text-[11.5px] text-[rgb(var(--mac-text-3))]">
                  No apps match “{query}”.
                </div>
              )}
            </>
          )}

          {tab === 'updates' && (
            <>
              <div className="mb-2 text-[13px] font-semibold text-[rgb(var(--mac-text))]">
                Updates
              </div>
              <div className="flex items-center gap-2 rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] px-2.5 py-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#30D158]/15 text-[#30D158]">
                  <Check size={13} />
                </span>
                <span className="text-[11.5px] text-[rgb(var(--mac-text))]">
                  All apps are up to date.
                </span>
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-[9px] border border-dashed border-[var(--mac-border)] px-2 py-3 text-[11px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
              >
                <Upload size={12} /> Install an app from a .dmg, .app or .pkg file
              </button>
            </>
          )}
        </div>
      </div>

      {pkg && (
        <InstallerSheet
          pkg={pkg}
          onInstall={completeInstall}
          onOpen={openResult}
          onClose={() => setPkg(null)}
        />
      )}
    </div>
  );
}
