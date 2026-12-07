import { FolderOpen, Trash2 } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import GenericAppIcon from '../icons/GenericAppIcon';
import { removeThirdParty } from '@/lib/apps';

function formatSize(bytes) {
  if (!bytes) return '—';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function InstalledApp({ entry, controls, onOpenFinder }) {
  if (!entry) return null;

  const rows = [
    { label: 'Version', value: '1.0' },
    { label: 'Kind', value: entry.kind || 'Application' },
    { label: 'Size', value: formatSize(entry.size) },
    { label: 'Source', value: entry.source || 'Installed from file' },
    {
      label: 'Installed',
      value: entry.installedAt
        ? new Date(entry.installedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Today',
    },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title={entry.name}
      />

      <div className="min-h-0 flex-1 overflow-y-auto p-4 mac-scroll">
        <div className="flex items-center gap-3">
          <span className="h-14 w-14 shrink-0 drop-shadow">
            <GenericAppIcon />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[15px] font-semibold text-[rgb(var(--mac-text))]">
              {entry.name}
            </div>
            <div className="text-[10.5px] text-[rgb(var(--mac-text-3))]">
              Third-party application
            </div>
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))]">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={`flex items-center gap-2 px-2.5 py-[6px] ${
                index ? 'border-t border-[var(--mac-border)]' : ''
              }`}
            >
              <span className="w-[68px] shrink-0 text-[10.5px] text-[rgb(var(--mac-text-3))]">
                {row.label}
              </span>
              <span className="min-w-0 flex-1 truncate text-[11.5px] text-[rgb(var(--mac-text))]">
                {row.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenFinder?.('/Applications')}
            className="flex items-center gap-1.5 rounded-[7px] bg-[var(--mac-hover)] px-2.5 py-[5px] text-[11.5px] text-[rgb(var(--mac-text))] hover:brightness-[0.97]"
          >
            <FolderOpen size={12} /> Show in Applications
          </button>
          <button
            type="button"
            onClick={() => {
              removeThirdParty(entry.id);
              controls.onClose();
            }}
            className="ml-auto flex items-center gap-1.5 rounded-[7px] px-2 py-[5px] text-[11.5px] text-[#FF453A] hover:bg-[#FF453A]/10"
          >
            <Trash2 size={12} /> Uninstall
          </button>
        </div>
      </div>
    </div>
  );
}
