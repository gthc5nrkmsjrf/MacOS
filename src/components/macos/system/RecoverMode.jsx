import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  HardDrive,
  Power,
  RotateCcw,
  Terminal,
  Wifi,
} from 'lucide-react';
import AppleLogo from '../AppleLogo';
import { cn } from '@/lib/utils';

const OPTIONS = [
  {
    id: 'restore',
    label: 'Restore From Time Machine Backup',
    desc: 'Restore your Mac from an existing Time Machine backup.',
    icon: Clock,
  },
  {
    id: 'reinstall',
    label: 'Reinstall macOS Sequoia',
    desc: 'Reinstall macOS on this Mac. Your files are kept.',
    icon: RotateCcw,
  },
  {
    id: 'safari',
    label: 'Safari',
    desc: 'Browse the web to look up help while in Recovery.',
    icon: Globe,
  },
  {
    id: 'disk',
    label: 'Disk Utility',
    desc: 'Repair or erase a disk using Disk Utility.',
    icon: HardDrive,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    desc: 'Open a command-line shell in Recovery.',
    icon: Terminal,
  },
];

const HELP_ARTICLE = [
  'If your Mac doesn’t start up all the way',
  '',
  '1. Press and hold the power button for 10 seconds, then release it.',
  '2. Press the power button again to turn on your Mac.',
  '3. If the Mac still doesn’t start up, use macOS Recovery to',
  '   reinstall macOS. Your documents and apps are kept.',
  '',
  'You can also run First Aid in Disk Utility to check the startup disk.',
];

export default function RecoveryMode({ onRestart, onShutdown }) {
  const [view, setView] = useState('home');
  const [appleMenu, setAppleMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [lines, setLines] = useState(['Last login: Thu Nov 13 09:02:11 on console', 'Recovery shell — type "help"']);

  const startReinstall = () => {
    setView('progress');
    setProgress(0);
    setDone(false);
    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + 4);
      setProgress(value);
      if (value >= 100) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, 90);
  };

  const runTerminal = (event) => {
    if (event.key !== 'Enter') return;
    const command = event.target.value.trim();
    event.target.value = '';
    if (!command) return;
    const response =
      command === 'help'
        ? ['ls, pwd, diskutil list, resetpassword, reboot, shutdown']
        : command === 'ls'
          ? ['Applications  Volumes  bin  etc  private  sbin  tmp  usr  var']
          : command === 'pwd'
            ? ['/Volumes/Macintosh HD']
            : command === 'diskutil list'
              ? [
                  '/dev/disk3 (internal, physical):',
                  '   0:  GUID_partition_scheme            *512.1 GB   disk3',
                  '   1:  Apple_APFS_ISC                    524.3 MB   disk3s1',
                  '   2:  Apple_APFS Container              512.0 GB   disk3s2',
                ]
              : command === 'reboot'
                ? ['rebooting…']
                : [`zsh: command not found: ${command}`];
    setLines((current) => [...current, `bash-3.2# ${command}`, ...response]);
    if (command === 'reboot') window.setTimeout(onRestart, 700);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex flex-col bg-[#1c1c1e] text-white">
      <div className="flex h-[26px] shrink-0 items-center bg-black/40 px-2 text-[12.5px] font-semibold">
        <div className="relative">
          <button
            type="button"
            onClick={() => setAppleMenu((value) => !value)}
            className="flex h-[20px] items-center rounded-[4px] px-2 hover:bg-white/15"
            aria-label="Apple menu"
          >
            <AppleLogo className="h-[14px] w-[14px] text-white" />
          </button>
          {appleMenu && (
            <div className="absolute left-0 top-[22px] z-20 min-w-[210px] rounded-[10px] border border-white/15 bg-[#2c2c2e]/95 p-1 text-[13px] font-normal shadow-2xl backdrop-blur-2xl">
              {[
                { label: 'About This Mac', disabled: true },
                { label: 'Startup Disk…', disabled: true },
                { divider: true },
                { label: 'Restart…', onSelect: onRestart },
                { label: 'Shut Down…', onSelect: onShutdown },
              ].map((item, index) =>
                item.divider ? (
                  <div key={`d-${index}`} className="my-1 h-px bg-white/10" />
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    disabled={item.disabled}
                    onClick={() => {
                      setAppleMenu(false);
                      item.onSelect?.();
                    }}
                    className="flex w-full items-center rounded-[5px] px-2.5 py-[4px] text-left hover:bg-[#0A84FF] disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    {item.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
        <span className="ml-3">Recovery Assistant</span>
        <div className="ml-auto flex items-center gap-3 text-white/85">
          <Wifi size={14} />
          <span className="text-[11.5px] font-normal tabular-nums">100%</span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center p-6">
        {view === 'home' && (
          <div className="w-[560px] max-w-full overflow-hidden rounded-[12px] border border-white/15 bg-[#2c2c2e] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <div className="border-b border-white/10 px-5 py-3 text-center text-[13px] font-semibold">
              macOS Recovery
            </div>
            <div className="divide-y divide-white/10">
              {OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setView(option.id)}
                    className="flex w-full items-center gap-3 px-5 py-3 text-left transition hover:bg-white/5"
                  >
                    <Icon size={19} className="shrink-0 text-white/70" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-medium">{option.label}</span>
                      <span className="mt-0.5 block text-[10.5px] leading-snug text-white/50">
                        {option.desc}
                      </span>
                    </span>
                    <ChevronRight size={14} className="shrink-0 text-white/40" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {view === 'progress' && (
          <div className="w-[440px] text-center">
            <div className="text-[14px] font-medium">Reinstalling macOS Sequoia…</div>
            <div className="mx-auto mt-5 h-[6px] w-[300px] overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 text-[11.5px] text-white/55">
              {done ? 'Finished' : `About ${Math.max(1, Math.round((100 - progress) / 3.5))} minutes remaining`}
            </div>
            {done && (
              <div className="mt-6">
                <p className="text-[12px] text-white/75">
                  macOS Sequoia has been reinstalled. Your Mac needs to restart.
                </p>
                <button
                  type="button"
                  onClick={onRestart}
                  className="mt-4 rounded-[7px] bg-[#0A84FF] px-4 py-1.5 text-[12px] font-medium"
                >
                  Restart
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'disk' && (
          <div className="w-[520px] max-w-full overflow-hidden rounded-[12px] border border-white/15 bg-[#2c2c2e]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-[12px] font-medium">
              <button
                type="button"
                onClick={() => setView('home')}
                className="rounded p-0.5 hover:bg-white/10"
                aria-label="Back"
              >
                <ChevronLeft size={14} />
              </button>
              Disk Utility
            </div>
            <div className="p-4">
              <div className="rounded-[8px] border border-white/10">
                {['Macintosh HD', 'Macintosh HD - Data', 'Apple SSD SM0512L'].map((disk, index) => (
                  <div
                    key={disk}
                    className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[11.5px] last:border-b-0"
                  >
                    <span className="flex items-center gap-2">
                      <HardDrive size={13} className="text-white/60" />
                      {disk}
                    </span>
                    <span className="text-[10.5px] text-white/45">
                      {index === 2 ? '512 GB' : 'APFS Volume'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] text-white/50">First Aid checks the volume for errors.</span>
                <button
                  type="button"
                  onClick={() => setView('firstaid')}
                  className="rounded-[6px] bg-white/15 px-3 py-1 text-[11.5px] font-medium hover:bg-white/25"
                >
                  First Aid
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'firstaid' && (
          <div className="w-[420px] text-center">
            <HardDrive size={34} className="mx-auto text-white/60" />
            <div className="mt-3 text-[13px] font-medium">Running First Aid on “Macintosh HD”</div>
            <div className="mx-auto mt-4 h-[6px] w-[260px] overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-white" />
            </div>
            <p className="mt-3 text-[11.5px] text-white/55">
              Checking the APFS container and file system…
            </p>
            <button
              type="button"
              onClick={() => setView('home')}
              className="mt-5 rounded-[6px] bg-white/15 px-3 py-1 text-[11.5px] font-medium hover:bg-white/25"
            >
              Done
            </button>
          </div>
        )}

        {view === 'restore' && (
          <div className="w-[400px] text-center">
            <Clock size={32} className="mx-auto text-white/60" />
            <div className="mt-3 text-[13px] font-medium">No Time Machine backups found</div>
            <p className="mt-2 text-[11.5px] text-white/55">
              Connect a Time Machine backup disk, then choose Restore From Time Machine Backup again.
            </p>
            <button
              type="button"
              onClick={() => setView('home')}
              className="mt-5 rounded-[6px] bg-white/15 px-3 py-1 text-[11.5px] font-medium hover:bg-white/25"
            >
              Back
            </button>
          </div>
        )}

        {view === 'safari' && (
          <div className="flex h-[420px] w-[620px] max-w-full flex-col overflow-hidden rounded-[10px] border border-white/15 bg-white text-neutral-800">
            <div className="flex h-[34px] items-center gap-2 border-b border-black/10 bg-[#e9e7e4] px-2">
              <button
                type="button"
                onClick={() => setView('home')}
                className="rounded p-1 hover:bg-black/10"
                aria-label="Back"
              >
                <ChevronLeft size={14} />
              </button>
              <div className="flex h-[22px] flex-1 items-center rounded-[5px] bg-white px-2 text-[11px] text-neutral-500">
                support.apple.com/mac/startup
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6">
              <h1 className="text-[19px] font-semibold">If your Mac doesn’t start up all the way</h1>
              <pre className="mt-4 whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-neutral-600">
                {HELP_ARTICLE.join('\n')}
              </pre>
            </div>
          </div>
        )}

        {view === 'terminal' && (
          <div className="flex h-[380px] w-[620px] max-w-full flex-col overflow-hidden rounded-[10px] border border-white/15 bg-black/80 font-mono text-[12px]">
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-1.5 text-[11px] text-white/60">
              <button
                type="button"
                onClick={() => setView('home')}
                className="rounded p-0.5 hover:bg-white/10"
                aria-label="Back"
              >
                <ChevronLeft size={12} />
              </button>
              bash — 80×24
            </div>
            <div className="flex-1 space-y-0.5 overflow-auto p-3">
              {lines.map((line, index) => (
                <div key={index} className="whitespace-pre-wrap text-white/85">
                  {line}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 border-t border-white/10 px-3 py-1.5">
              <span className="text-emerald-300">bash-3.2#</span>
              <input
                autoFocus
                onKeyDown={runTerminal}
                className="w-full bg-transparent text-white outline-none"
                aria-label="Recovery terminal input"
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-black/30 px-4 py-2 text-[11px] text-white/50">
        <span>macOS Recovery — Tahoe 26</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onShutdown}
            className="flex items-center gap-1 rounded-[6px] bg-white/10 px-2.5 py-1 hover:bg-white/20"
          >
            <Power size={11} /> Shut Down
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-1 rounded-[6px] bg-[#0A84FF] px-2.5 py-1 font-medium text-white hover:opacity-90"
          >
            <RotateCcw size={11} /> Restart
          </button>
        </div>
      </div>
    </div>
  );
}
