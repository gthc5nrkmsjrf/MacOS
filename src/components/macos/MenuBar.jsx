import { useEffect, useRef, useState } from 'react';
import { BatteryFull, Search, SlidersHorizontal, Wifi } from 'lucide-react';
import AppleLogo from './AppleLogo';
import ControlCenter from './ControlCenter';
import { appName } from '@/lib/apps';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

const SEPARATOR = { divider: true };

export default function MenuBar({ activeApp, actions }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [controlCenter, setControlCenter] = useState(false);
  const [now, setNow] = useState(new Date());
  const [settings] = useMacSettings();
  const barRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 20000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onDown = (event) => {
      if (barRef.current && !barRef.current.contains(event.target)) {
        setOpenMenu(null);
        setControlCenter(false);
      }
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setControlCenter(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const app = appName(activeApp);

  const menus = [
    {
      id: 'apple',
      label: null,
      items: [
        { label: 'About This Mac', onSelect: actions.about },
        SEPARATOR,
        { label: 'System Settings…', onSelect: actions.settings },
        { label: 'App Store…', disabled: true },
        SEPARATOR,
        { label: 'Recent Items', disabled: true },
        SEPARATOR,
        { label: 'Force Quit…', shortcut: '⌥⌘⎋', disabled: true },
        SEPARATOR,
        { label: 'Sleep', onSelect: actions.sleep },
        { label: 'Restart…', onSelect: actions.restart },
        { label: 'Shut Down…', onSelect: actions.shutdown },
        SEPARATOR,
        { label: 'Restart in Recovery Mode…', onSelect: actions.recovery },
        SEPARATOR,
        { label: 'Lock Screen', shortcut: '⌃⌘Q', onSelect: actions.lock },
        { label: 'Log Out sequoia…', shortcut: '⇧⌘Q', onSelect: actions.lock },
      ],
    },
    {
      id: 'app',
      label: app,
      items: [
        { label: `About ${app}`, onSelect: actions.about },
        SEPARATOR,
        { label: 'Settings…', shortcut: '⌘,', onSelect: actions.settings },
        SEPARATOR,
        { label: `Hide ${app}`, shortcut: '⌘H', disabled: true },
        { label: `Quit ${app}`, shortcut: '⌘Q', onSelect: actions.closeFocused },
      ],
    },
    {
      id: 'file',
      label: 'File',
      items: [
        {
          label: activeApp === 'safari' ? 'New Tab' : 'New Finder Window',
          shortcut: '⌘N',
          onSelect: actions.newWindow,
        },
        { label: 'New Folder', shortcut: '⇧⌘N', onSelect: actions.newFolder },
        { label: 'Open…', shortcut: '⌘O', disabled: true },
        SEPARATOR,
        { label: 'Close Window', shortcut: '⌘W', onSelect: actions.closeFocused },
        { label: 'Print…', shortcut: '⌘P', disabled: true },
      ],
    },
    {
      id: 'edit',
      label: 'Edit',
      items: [
        { label: 'Undo', shortcut: '⌘Z', disabled: true },
        { label: 'Redo', shortcut: '⇧⌘Z', disabled: true },
        SEPARATOR,
        { label: 'Cut', shortcut: '⌘X', disabled: true },
        { label: 'Copy', shortcut: '⌘C', disabled: true },
        { label: 'Paste', shortcut: '⌘V', disabled: true },
        { label: 'Select All', shortcut: '⌘A', disabled: true },
      ],
    },
    {
      id: 'view',
      label: 'View',
      items: [
        { label: 'Enter Full Screen', shortcut: '⌃⌘F', onSelect: actions.zoomFocused },
        SEPARATOR,
        { label: 'Show Launchpad', onSelect: actions.launchpad },
      ],
    },
    {
      id: 'go',
      label: 'Go',
      items: [
        { label: 'Home', shortcut: '⇧⌘H', onSelect: () => actions.openFinder('Home') },
        { label: 'Desktop', shortcut: '⇧⌘D', onSelect: () => actions.openFinder('Desktop') },
        { label: 'Documents', shortcut: '⇧⌘O', onSelect: () => actions.openFinder('Documents') },
        { label: 'Downloads', shortcut: '⌥⌘L', onSelect: () => actions.openFinder('Downloads') },
        { label: 'Applications', shortcut: '⇧⌘A', onSelect: () => actions.openFinder('Applications') },
        SEPARATOR,
        { label: 'Computer', onSelect: () => actions.openFinder('Computer') },
      ],
    },
    {
      id: 'window',
      label: 'Window',
      items: [
        { label: 'Minimize', shortcut: '⌘M', onSelect: actions.minimizeFocused },
        { label: 'Zoom', onSelect: actions.zoomFocused },
        SEPARATOR,
        { label: 'Bring All to Front', onSelect: actions.bringAllToFront },
      ],
    },
    {
      id: 'help',
      label: 'Help',
      items: [{ label: 'macOS Help', onSelect: actions.help }],
    },
  ];

  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: !settings.clock24,
  });

  return (
    <div
      ref={barRef}
      className="fixed inset-x-0 top-0 z-[500] flex h-[26px] select-none items-center bg-[#00000030] px-2 text-[13px] font-semibold text-white backdrop-blur-[18px]"
    >
      <div className="flex items-center">
        {menus.map((menu, index) => (
          <div key={menu.id} className="relative">
            <button
              type="button"
              onMouseDown={(event) => {
                event.preventDefault();
                setOpenMenu(openMenu === menu.id ? null : menu.id);
                setControlCenter(false);
              }}
              onMouseEnter={() => {
                if (openMenu && openMenu !== menu.id) setOpenMenu(menu.id);
              }}
              className={cn(
                'flex h-[20px] items-center rounded-[4px] px-2 mac-menubar-text transition-colors',
                index > 1 && 'hidden sm:flex',
                openMenu === menu.id ? 'bg-white/25' : 'hover:bg-white/15',
              )}
              aria-label={menu.label || 'Apple menu'}
            >
              {menu.label ? (
                <span className={index === 1 ? 'font-bold' : ''}>{menu.label}</span>
              ) : (
                <AppleLogo className="h-[14px] w-[14px] text-white" />
              )}
            </button>

            {openMenu === menu.id && (
              <div
                className="absolute left-0 top-[24px] min-w-[236px] rounded-[10px] border border-black/10 bg-[rgb(var(--mac-panel))] p-1 text-[13px] font-normal text-[rgb(var(--mac-text))] shadow-[0_18px_50px_rgba(0,0,0,0.34)] backdrop-blur-2xl mac-menu-in"
                onMouseDown={(event) => event.stopPropagation()}
              >
                {menu.items.map((item, itemIndex) =>
                  item.divider ? (
                    <div key={`d-${itemIndex}`} className="my-1 h-px bg-[var(--mac-border)]" />
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      disabled={item.disabled}
                      onClick={() => {
                        setOpenMenu(null);
                        item.onSelect?.();
                      }}
                      className="group flex w-full items-center justify-between gap-6 rounded-[5px] px-2.5 py-[4px] text-left hover:bg-[var(--mac-accent)] hover:text-white disabled:hover:bg-transparent disabled:hover:text-[rgb(var(--mac-text))]"
                    >
                      <span className={cn(item.disabled && 'opacity-40')}>{item.label}</span>
                      <span
                        className={cn(
                          'text-[12px] text-[rgb(var(--mac-text-3))] group-hover:text-white/80',
                          item.disabled && 'opacity-40',
                        )}
                      >
                        {item.shortcut}
                      </span>
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="relative ml-auto flex items-center gap-2 text-white sm:gap-3.5">
        {settings.wifi && <Wifi size={14} className="mac-menubar-text" />}
        <BatteryFull size={18} className="mac-menubar-text" />
        <button
          type="button"
          onClick={actions.spotlight}
          className="flex h-[20px] items-center rounded-[4px] px-1 transition-colors hover:bg-white/15"
          aria-label="Spotlight Search"
        >
          <Search size={13} className="mac-menubar-text" />
        </button>
        <button
          type="button"
          onClick={() => {
            setControlCenter((value) => !value);
            setOpenMenu(null);
          }}
          className={cn(
            'flex h-[20px] items-center rounded-[4px] px-1 transition-colors mac-menubar-text',
            controlCenter ? 'bg-white/25' : 'hover:bg-white/15',
          )}
          aria-label="Control Center"
        >
          <SlidersHorizontal size={13} />
        </button>
        <span className="whitespace-nowrap tabular-nums mac-menubar-text">
          <span className="hidden sm:inline">{dateStr} </span>
          {timeStr}
        </span>

        {controlCenter && <ControlCenter />}
      </div>
    </div>
  );
}
