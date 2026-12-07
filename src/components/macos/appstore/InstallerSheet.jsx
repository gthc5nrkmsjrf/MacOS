import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import AppIcon from '../../AppIcon';

const LABELS = {
  dmg: 'Disk Image',
  pkg: 'Installer Package',
  app: 'Application',
};

export default function InstallerSheet({ pkg, onInstall, onOpen, onClose }) {
  const steps =
    pkg.ext === 'dmg'
      ? [
          'Verifying developer signature…',
          'Mounting disk image…',
          `Copying ${pkg.name}.app to Applications…`,
          'Registering with LaunchServices…',
        ]
      : pkg.ext === 'pkg'
        ? [
            'Verifying installer package…',
            'Authenticating…',
            `Installing ${pkg.name}…`,
            'Running package scripts…',
          ]
        : [
            'Verifying application…',
            `Copying ${pkg.name} to Applications…`,
            'Registering with LaunchServices…',
          ];

  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      progressRef.current = Math.min(100, progressRef.current + 5);
      setProgress(progressRef.current);
      if (progressRef.current >= 100) {
        window.clearInterval(timer);
        setResult(onInstall());
      }
    }, 80);
    return () => window.clearInterval(timer);
  }, []);

  const stepIndex = Math.min(steps.length - 1, Math.floor((progress / 100) * steps.length));
  const done = progress >= 100;

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[2px]">
      <div className="tahoe-card w-[320px] max-w-full rounded-[16px] p-4">
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 shrink-0">
            <AppIcon app={result?.appId || 'generic'} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-[rgb(var(--mac-text))]">
              {pkg.name}
            </div>
            <div className="truncate text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {LABELS[pkg.ext]} · {pkg.source}
            </div>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--mac-hover)]">
          <div
            className="h-full rounded-full bg-[var(--mac-accent)] transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-[rgb(var(--mac-text-2))]">
          {done ? (
            <>
              <Check size={11} className="text-[#30D158]" /> Installed successfully
            </>
          ) : (
            steps[stepIndex]
          )}
        </div>

        <div className="mt-3 flex items-center justify-end gap-1.5">
          {done ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="rounded-[7px] px-2.5 py-[5px] text-[11.5px] text-[rgb(var(--mac-text))] hover:bg-[var(--mac-hover)]"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => onOpen(result)}
                className="rounded-[7px] bg-[var(--mac-accent)] px-3 py-[5px] text-[11.5px] font-medium text-white"
              >
                Open
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="rounded-[7px] px-2.5 py-[5px] text-[11.5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
