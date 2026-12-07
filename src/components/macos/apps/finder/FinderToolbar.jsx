import {
  ChevronLeft,
  ChevronRight,
  FolderPlus,
  LayoutGrid,
  List,
  Columns3,
  Search,
} from 'lucide-react';
import TrafficLights from '../../TrafficLights';
import { cn } from '@/lib/utils';

const VIEWS = [
  { id: 'icon', icon: LayoutGrid, label: 'as Icons' },
  { id: 'list', icon: List, label: 'as List' },
  { id: 'column', icon: Columns3, label: 'as Columns' },
];

export default function FinderToolbar({
  controls,
  title,
  view,
  setView,
  query,
  setQuery,
  canBack,
  canForward,
  onBack,
  onForward,
  onNewFolder,
}) {
  return (
    <div
      data-drag-handle
      className="flex h-[42px] shrink-0 select-none items-center gap-2 border-b border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3"
    >
      <TrafficLights
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      />

      <div className="ml-2 flex items-center gap-0.5" data-nodrag>
        <button
          type="button"
          onClick={onBack}
          disabled={!canBack}
          aria-label="Back"
          className="flex h-6 w-6 items-center justify-center rounded text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={onForward}
          disabled={!canForward}
          aria-label="Forward"
          className="flex h-6 w-6 items-center justify-center rounded text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="truncate text-[13px] font-semibold">{title}</div>

      <div className="ml-auto flex items-center gap-1.5" data-nodrag>
        <div className="flex items-center gap-0.5 rounded-[6px] bg-[var(--mac-hover)] p-0.5">
          {VIEWS.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setView(option.id)}
                aria-label={`Show ${option.label}`}
                className={cn(
                  'flex h-[20px] w-[24px] items-center justify-center rounded-[4px] text-[rgb(var(--mac-text-2))] transition',
                  view === option.id
                    ? 'bg-[rgb(var(--mac-panel))] shadow-sm'
                    : 'hover:bg-[var(--mac-hover)]',
                )}
              >
                <Icon size={12.5} />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNewFolder}
          aria-label="New Folder"
          className="hidden h-6 w-6 items-center justify-center rounded text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] sm:flex"
        >
          <FolderPlus size={15} />
        </button>

        <div className="flex h-[24px] items-center gap-1 rounded-[6px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-1.5">
          <Search size={11} className="text-[rgb(var(--mac-text-3))]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="w-[72px] bg-transparent text-[11.5px] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
          />
        </div>
      </div>
    </div>
  );
}
