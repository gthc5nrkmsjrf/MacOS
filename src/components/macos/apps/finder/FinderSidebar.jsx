import { useState } from 'react';
import {
  AppWindow,
  Clock,
  Download,
  FileText,
  Film,
  Folder,
  HardDrive,
  House,
  Image,
  Music,
} from 'lucide-react';
import { HOME } from '@/lib/fs';
import { cn } from '@/lib/utils';

const SECTIONS = [
  {
    title: 'Favorites',
    items: [
      { label: 'Recents', icon: Clock, path: 'recents' },
      { label: 'Applications', icon: AppWindow, path: '/Applications' },
      { label: 'Desktop', icon: Folder, path: `${HOME}/Desktop` },
      { label: 'Documents', icon: FileText, path: `${HOME}/Documents` },
      { label: 'Downloads', icon: Download, path: `${HOME}/Downloads` },
      { label: 'Pictures', icon: Image, path: `${HOME}/Pictures` },
      { label: 'Music', icon: Music, path: `${HOME}/Music` },
      { label: 'Movies', icon: Film, path: `${HOME}/Movies` },
    ],
  },
  {
    title: 'Locations',
    items: [
      { label: 'Macintosh HD', icon: HardDrive, path: '/' },
      { label: 'sequoia', icon: House, path: HOME },
    ],
  },
];

export default function FinderSidebar({ current, onNavigate, onDropPath }) {
  const [dropTarget, setDropTarget] = useState(null);

  return (
    <aside className="hidden w-[176px] shrink-0 overflow-y-auto border-r border-[var(--mac-border)] bg-[rgb(var(--mac-sidebar))] px-2 py-2.5 mac-scroll sm:block">
      {SECTIONS.map((section) => (
        <div key={section.title} className="mb-3">
          <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
            {section.title}
          </div>
          {section.items.map((item) => {
            const Icon = item.icon;
            const active = current === item.path;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.path)}
                onDragOver={(event) => {
                  if (item.path === 'recents') return;
                  event.preventDefault();
                  setDropTarget(item.path);
                }}
                onDragLeave={() => setDropTarget(null)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDropTarget(null);
                  const source = event.dataTransfer.getData('text/plain');
                  if (source) onDropPath(source, item.path);
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-[6px] px-2 py-[5px] text-left text-[12px] transition',
                  active
                    ? 'bg-[var(--mac-select)] font-medium'
                    : 'hover:bg-[var(--mac-hover)]',
                  dropTarget === item.path && 'ring-1 ring-[var(--mac-accent)]',
                )}
              >
                <Icon size={13} className="shrink-0 text-[var(--mac-accent)]" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
