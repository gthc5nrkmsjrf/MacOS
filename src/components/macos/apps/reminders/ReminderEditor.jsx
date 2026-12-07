import { Flag, Trash2, X } from 'lucide-react';
import {
  LISTS,
  deleteReminder,
  toInputValue,
  updateReminder,
} from '@/lib/remindersStore';

const FIELD =
  'rounded-md border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 py-1.5 text-[12px] text-[rgb(var(--mac-text))] outline-none focus:border-[var(--mac-accent)]';

export default function ReminderEditor({ reminder, onClose }) {
  const patch = (value) => updateReminder(reminder.id, value);

  return (
    <div className="hidden w-[248px] shrink-0 flex-col gap-2.5 border-l border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-4 md:flex">
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
          Details
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-0.5 text-[rgb(var(--mac-text-3))] hover:bg-[var(--mac-hover)]"
          aria-label="Close details"
        >
          <X size={14} />
        </button>
      </div>

      <input
        value={reminder.title}
        onChange={(event) => patch({ title: event.target.value })}
        className={FIELD}
      />

      <textarea
        value={reminder.notes || ''}
        onChange={(event) => patch({ notes: event.target.value })}
        placeholder="Notes"
        rows={3}
        className={`${FIELD} resize-none`}
      />

      <label className="flex flex-col gap-1 text-[10.5px] font-medium text-[rgb(var(--mac-text-3))]">
        Due date
        <input
          type="datetime-local"
          value={toInputValue(reminder.due)}
          onChange={(event) =>
            patch({ due: event.target.value ? new Date(event.target.value).toISOString() : null })
          }
          className={FIELD}
        />
      </label>

      <label className="flex flex-col gap-1 text-[10.5px] font-medium text-[rgb(var(--mac-text-3))]">
        List
        <select
          value={reminder.listId}
          onChange={(event) => patch({ listId: event.target.value })}
          className={FIELD}
        >
          {LISTS.map((list) => (
            <option key={list.id} value={list.id}>
              {list.name}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={() => patch({ flagged: !reminder.flagged })}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--mac-hover)] py-1.5 text-[11.5px] font-medium text-[rgb(var(--mac-text))]"
        >
          <Flag size={12} className={reminder.flagged ? 'text-[#FF9F0A]' : ''} />
          {reminder.flagged ? 'Flagged' : 'Flag'}
        </button>
        <button
          type="button"
          onClick={() => {
            deleteReminder(reminder.id);
            onClose();
          }}
          className="flex items-center justify-center rounded-md bg-[var(--mac-hover)] p-1.5 text-[#FF453A]"
          aria-label="Delete reminder"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
