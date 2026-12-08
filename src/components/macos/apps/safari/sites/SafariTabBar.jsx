import { Plus, X } from 'lucide-react';
import { titleForEntry } from '@/lib/safariSites';
import { cn } from '@/lib/utils';

export default function SafariTabBar({ tabs, activeId, onSelect, onClose, onNewTab }) {
  return (
    <div
      data-nodrag
      className="flex h-[30px] shrink-0 select-none items-end gap-1 overflow-x-auto border-b border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-2 mac-scroll"
    >
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => onSelect(tab.id)}
          className={cn(
            'group flex h-[26px] max-w-[190px] shrink-0 cursor-default items-center gap-1.5 rounded-t-[6px] px-2.5 text-[11.5px] transition',
            tab.id === activeId
              ? 'bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))] shadow-[0_-1px_0_rgba(0,0,0,0.06)]'
              : 'text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]',
          )}
        >
          <span className="truncate">{titleForEntry(tab.history[tab.index])}</span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClose(tab.id);
            }}
            aria-label="Close tab"
            className="rounded p-0.5 opacity-0 transition hover:bg-[var(--mac-select)] group-hover:opacity-100"
          >
            <X size={9.5} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={onNewTab}
        aria-label="New tab"
        className="mb-[3px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded text-[rgb(var(--mac-text-3))] hover:bg-[var(--mac-hover)]"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}
