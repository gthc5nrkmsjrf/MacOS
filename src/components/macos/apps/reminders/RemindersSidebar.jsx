import { Layers } from 'lucide-react';
import { LISTS } from '@/lib/remindersStore';
import { cn } from '@/lib/utils';

export default function RemindersSidebar({ items, active, onSelect }) {
  const countFor = (id) =>
    items.filter((item) => !item.completed && (id === 'all' || item.listId === id)).length;

  const entries = [{ id: 'all', name: 'All', color: '#8E8E93' }, ...LISTS];

  return (
    <div className="hidden w-[186px] shrink-0 flex-col gap-0.5 border-r border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))]/50 p-2 sm:flex">
      <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
        Lists
      </p>
      {entries.map((list) => (
        <button
          key={list.id}
          type="button"
          onClick={() => onSelect(list.id)}
          className={cn(
            'flex items-center gap-2 rounded-md px-2 py-[6px] text-left text-[12.5px] transition',
            active === list.id
              ? 'bg-[var(--mac-select)] font-medium text-[rgb(var(--mac-text))]'
              : 'text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]',
          )}
        >
          {list.id === 'all' ? (
            <Layers size={13} className="shrink-0" />
          ) : (
            <span
              className="h-[9px] w-[9px] shrink-0 rounded-full"
              style={{ background: list.color }}
            />
          )}
          <span className="flex-1 truncate">{list.name}</span>
          <span className="text-[11px] text-[rgb(var(--mac-text-3))]">{countFor(list.id)}</span>
        </button>
      ))}
    </div>
  );
}
