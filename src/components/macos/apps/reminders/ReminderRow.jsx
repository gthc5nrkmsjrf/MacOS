import { Circle, CircleCheck, Flag, Trash2 } from 'lucide-react';
import { formatDue } from '@/lib/remindersStore';
import { cn } from '@/lib/utils';

export default function ReminderRow({ reminder, selected, onSelect, onToggle, onDelete }) {
  const overdue =
    reminder.due && !reminder.completed && new Date(reminder.due).getTime() < Date.now();

  return (
    <div
      onClick={onSelect}
      className={cn(
        'group flex cursor-default items-start gap-2.5 rounded-lg px-2 py-2 transition',
        selected ? 'bg-[var(--mac-select)]' : 'hover:bg-[var(--mac-hover)]',
      )}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
        className="mt-[1px] shrink-0 text-[rgb(var(--mac-text-3))] transition hover:text-[var(--mac-accent)]"
        aria-label="Toggle reminder"
      >
        {reminder.completed ? (
          <CircleCheck size={16} className="text-[var(--mac-accent)]" />
        ) : (
          <Circle size={16} />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'truncate text-[13px]',
            reminder.completed
              ? 'text-[rgb(var(--mac-text-3))] line-through'
              : 'text-[rgb(var(--mac-text))]',
          )}
        >
          {reminder.title}
        </p>
        {(reminder.due || reminder.notes) && (
          <div className="mt-0.5 flex items-center gap-2 text-[11px]">
            {reminder.due && (
              <span className={overdue ? 'text-[#FF453A]' : 'text-[rgb(var(--mac-text-3))]'}>
                {formatDue(reminder.due)}
              </span>
            )}
            {reminder.notes && (
              <span className="truncate text-[rgb(var(--mac-text-3))]">{reminder.notes}</span>
            )}
          </div>
        )}
      </div>

      {reminder.flagged && <Flag size={12} className="mt-1 shrink-0 text-[#FF9F0A]" />}

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onDelete();
        }}
        className="mt-0.5 shrink-0 text-[rgb(var(--mac-text-3))] opacity-0 transition hover:text-[#FF453A] group-hover:opacity-100"
        aria-label="Delete reminder"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}
