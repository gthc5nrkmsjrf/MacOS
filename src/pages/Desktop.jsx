import { useCallback, useEffect, useState } from 'react';
import { Power } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import useMacWindows from '@/hooks/useMacWindows';
import { getWallpaper } from '@/lib/wallpapers';
import { accentHex, isDarkAppearance, useMacSettings } from '@/lib/macSettings';
import { nodeAt, parentPath } from '@/lib/fs';
import { requestNewFolder } from '@/lib/macBus';
import MenuBar from '@/components/macos/MenuBar';
import Dock from '@/components/macos/Dock';
import MacWindow from '@/components/macos/MacWindow';
import Spotlight from '@/components/macos/Spotlight';
import Launchpad from '@/components/macos/Launchpad';
import DesktopIcons from '@/components/macos/DesktopIcons';
import QuickLook from '@/components/macos/QuickLook';
import BootScreen from '@/components/macos/system/BootScreen';
import LoginScreen from '@/components/macos/system/LoginScreen';
import PowerDialog from '@/components/macos/system/PowerDialog';
import RecoveryMode from '@/components/macos/system/RecoveryMode';
import SafariApp from '@/components/macos/apps/SafariApp';
import FinderApp from '@/components/macos/apps/FinderApp';
import TerminalApp from '@/components/macos/apps/TerminalApp';
import MessagesApp from '@/components/macos/apps/MessagesApp';
import FaceTimeApp from '@/components/macos/apps/FaceTimeApp';
import NotesApp from '@/components/macos/apps/NotesApp';
import SettingsApp from '@/components/macos/apps/SettingsApp';
import AboutMac from '@/components/macos/apps/AboutMac';
import TrashApp from '@/components/macos/apps/TrashApp';
import CalculatorApp from '@/components/macos/apps/CalculatorApp';
import CalendarApp from '@/components/macos/apps/CalendarApp';
import PhotosApp from '@/components/macos/apps/PhotosApp';
import AppStoreApp from '@/components/macos/apps/AppStoreApp';
import StocksApp from '@/components/macos/apps/StocksApp';
import WeatherApp from '@/components/macos/apps/WeatherApp';
import RemindersApp from '@/components/macos/apps/RemindersApp';
import MapsApp from '@/components/macos/apps/MapsApp';
import ShortcutsApp from '@/components/macos/apps/ShortcutsApp';
import XcodeApp from '@/components/macos/apps/XcodeApp';
import DeveloperApp from '@/components/macos/apps/DeveloperApp';
import PhoneApp from '@/components/macos/apps/PhoneApp';
import InstalledApp from '@/components/macos/apps/InstalledApp';
import { cn } from '@/lib/utils';

export default function Desktop() {
  const isMobile = useIsMobile();
  const [settings] = useMacSettings();
  const {
    windows,
    focusedId,
    activeApp,
    open,
    close,
    minimize,
    zoom,
    setBounds,
    setTitle,
    focus,
    blur,
  } = useMacWindows(['safari']);

  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [quickLook, setQuickLook] = useState(null);
  const [phase, setPhase] = useState('boot');
  const [dialog, setDialog] = useState(null);
  const [hasLoggedIn, setHasLoggedIn] = useState(false);

  const dark = isDarkAppearance(settings.appearance);

  const openSpotlight = useCallback(() => setSpotlightOpen(true), []);
  const showQuickLook = useCallback((path, file) => setQuickLook({ path, file }), []);

  useEffect(() => {
    const onKey = (event) => {
      const mod = event.metaKey || event.ctrlKey;
      if (mod && (event.key.toLowerCase() === 'k' || event.code === 'Space')) {
        event.preventDefault();
        setSpotlightOpen(true);
      }
      if (mod && event.ctrlKey && event.key.toLowerCase() === 'q') {
        event.preventDefault();
        setPhase('login');
      }
      if (event.key === 'F4') {
        event.preventDefault();
        setLaunchpadOpen((value) => !value);
      }
      if (event.key === 'Escape') {
        setLaunchpadOpen(false);
        setSpotlightOpen(false);
        setQuickLook(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (phase !== 'boot') return undefined;
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'r') {
        event.preventDefault();
        setPhase('recovery');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  const actions = {
    about: () => open('about'),
    settings: () => open('settings'),
    sleep: () => setPhase('sleep'),
    restart: () => setDialog('restart'),
    shutdown: () => setDialog('shutdown'),
    recovery: () => setPhase('recovery'),
    lock: () => setPhase('login'),
    newWindow: () => (activeApp === 'safari' ? open('safari') : open('finder')),
    newFolder: () => requestNewFolder(focusedId),
    closeFocused: () => focusedId && close(focusedId),
    minimizeFocused: () => focusedId && minimize(focusedId),
    zoomFocused: () => focusedId && zoom(focusedId),
    openFinder: (folder) => open('finder', { folder }),
    help: () => open('safari'),
    spotlight: openSpotlight,
    launchpad: () => setLaunchpadOpen(true),
    bringAllToFront: () => {
      const front = windows
        .filter((window) => !window.minimized)
        .slice()
        .sort((a, b) => b.z - a.z)[0];
      if (front) focus(front.id);
    },
  };

  const running = Array.from(new Set(windows.map((window) => window.app)));

  const topWindowId = windows
    .filter((window) => !window.minimized)
    .slice()
    .sort((a, b) => b.z - a.z)[0]?.id;

  const openPath = (path) => {
    const node = nodeAt(path);
    if (node?.type === 'dir') open('finder', { folder: path });
    else open('finder', { folder: parentPath(path) || path });
  };

  const renderApp = (win) => {
    const controls = {
      onClose: () => close(win.id),
      onMinimize: () => minimize(win.id),
      onZoom: () => zoom(win.id),
    };

    switch (win.app) {
      case 'safari':
        return <SafariApp windowId={win.id} setTitle={setTitle} controls={controls} />;
      case 'finder':
        return (
          <FinderApp
            windowId={win.id}
            controls={controls}
            setTitle={(folder) => setTitle(win.id, folder)}
            startFolder={win.payload?.folder}
            onOpenApp={open}
            onQuickLook={showQuickLook}
          />
        );
      case 'terminal':
        return <TerminalApp controls={controls} onOpenApp={open} />;
      case 'messages':
        return <MessagesApp controls={controls} />;
      case 'facetime':
        return <FaceTimeApp controls={controls} />;
      case 'notes':
        return <NotesApp controls={controls} />;
      case 'settings':
        return <SettingsApp controls={controls} startPane={win.payload?.pane} />;
      case 'about':
        return <AboutMac controls={controls} onOpenSettings={() => open('settings')} />;
      case 'trash':
        return <TrashApp controls={controls} />;
      case 'calculator':
        return <CalculatorApp controls={controls} />;
      case 'calendar':
        return <CalendarApp controls={controls} />;
      case 'photos':
        return <PhotosApp controls={controls} />;
      case 'appstore':
        return <AppStoreApp controls={controls} onOpen={open} />;
      case 'stocks':
        return <StocksApp controls={controls} />;
      case 'weather':
        return <WeatherApp controls={controls} />;
      case 'reminders':
        return <RemindersApp controls={controls} />;
      case 'maps':
        return <MapsApp controls={controls} />;
      case 'shortcuts':
        return <ShortcutsApp controls={controls} onOpenApp={open} />;
      case 'xcode':
        return <XcodeApp controls={controls} />;
      case 'developer':
        return <DeveloperApp controls={controls} />;
      case 'phone':
        return <PhoneApp controls={controls} onOpenApp={open} />;
      default:
        return win.payload?.entry ? (
          <InstalledApp
            entry={win.payload.entry}
            controls={controls}
            onOpenFinder={(folder) => open('finder', { folder })}
          />
        ) : null;
    }
  };

  const wallpaperStyle = getWallpaper(settings.wallpaper).style;

  return (
    <div
      className={cn('mac-desktop fixed inset-0 select-none overflow-hidden', dark && 'mac-dark')}
      style={{ '--mac-accent': accentHex(settings.accent) }}
    >
      <div className="absolute inset-0" style={wallpaperStyle} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,0.16),transparent_60%)]" />

      <div className="absolute inset-0" onClick={blur} />

      <DesktopIcons
        onOpenPath={openPath}
        onOpenApp={open}
        onQuickLook={showQuickLook}
        onChangeWallpaper={() => open('settings', { pane: 'wallpaper' })}
        onDesktopFocus={blur}
      />

      <MenuBar activeApp={activeApp} actions={actions} />

      {windows.map((win) => (
        <MacWindow
          key={win.id}
          win={win}
          focused={win.id === focusedId}
          onFocus={focus}
          onBounds={setBounds}
          mobile={isMobile}
          mobileHidden={isMobile && win.id !== topWindowId}
        >
          {renderApp(win)}
        </MacWindow>
      ))}

      <Dock running={running} onOpen={open} onLaunchpad={() => setLaunchpadOpen(true)} />

      <Spotlight
        open={spotlightOpen}
        onOpen={open}
        onOpenPath={openPath}
        onClose={() => setSpotlightOpen(false)}
      />
      <Launchpad open={launchpadOpen} onOpen={open} onClose={() => setLaunchpadOpen(false)} />
      <QuickLook file={quickLook?.file} path={quickLook?.path} onClose={() => setQuickLook(null)} />

      {settings.brightness < 100 && (
        <div
          className="pointer-events-none absolute inset-0 z-[700] bg-black"
          style={{ opacity: ((100 - settings.brightness) / 100) * 0.6 }}
        />
      )}
      {settings.nightShift && (
        <div className="pointer-events-none absolute inset-0 z-[701] bg-[#ffb066] opacity-[0.18] mix-blend-multiply" />
      )}

      {phase === 'sleep' && (
        <button
          type="button"
          onClick={() => setPhase('login')}
          className="fixed inset-0 z-[950] flex cursor-pointer items-center justify-center bg-black"
        >
          <span className="text-[12px] text-white/30">Click anywhere to wake</span>
        </button>
      )}

      {phase === 'off' && (
        <button
          type="button"
          onClick={() => setPhase('boot')}
          className="fixed inset-0 z-[1000] flex cursor-pointer flex-col items-center justify-center gap-4 bg-black text-white/60"
        >
          <Power size={26} className="text-white/40" />
          <span className="text-[12.5px]">Click anywhere to start up</span>
        </button>
      )}

      {phase === 'boot' && <BootScreen onDone={() => setPhase('login')} />}

      {phase === 'login' && (
        <LoginScreen
          wallpaperStyle={wallpaperStyle}
          locked={hasLoggedIn}
          onLogin={() => {
            setHasLoggedIn(true);
            setPhase('ready');
          }}
        />
      )}

      {phase === 'recovery' && (
        <RecoveryMode
          onRestart={() => setPhase('boot')}
          onShutdown={() => setPhase('off')}
        />
      )}

      {dialog && (
        <PowerDialog
          kind={dialog}
          onCancel={() => setDialog(null)}
          onConfirm={() => {
            const kind = dialog;
            setDialog(null);
            setPhase(kind === 'restart' ? 'boot' : 'off');
          }}
        />
      )}
    </div>
  );
}
