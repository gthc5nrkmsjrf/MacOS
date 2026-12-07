import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CALENDARS } from '@/lib/calendarStore';
import { cn } from '@/lib/utils';

const FIELD =
  'w-full rounded-[7px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 py-[5px] text-[11.5px] text-[rgb(var(--mac-text))] outline-none focus:ring-2 focus:ring-[var(--mac-accent)]/40';

export default function EventEditor({ draft, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({
    title: '',
    calendarId: 'personal',
    start: '',
    end: '',
    allDay: false,
    location: '',
    notes: '',
    ...draft,
  });

  const update = (patch) => setForm((current) => ({ ...current, ...patch }));

  const toggleAllDay = (checked) => {
    const date = form.start.slice(0, 10) || new Date().toISOString().slice(0, 10);
    update({
      allDay: checked,
      start: checked ? `${date}T00:00` : form.start,
      end: checked ? `${date}T23:59` : form.end,
    });
  };

  const submit = () => {
    if (!form.title.trim()) return;
    onSave({ ...form, title: form.title.trim() });
  };

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]">
      <div className="tahoe-card flex max-h-full w-[318px] flex-col overflow-y-auto rounded-[16px] p-3 mac-scroll">
        <div className="mb-2 text-[13px] font-semibold text-[rgb(var(--mac-text))]">
          {draft.id ? 'Edit Event' : 'New Event'}
        </div>

        <input
          autoFocus
          value={form.title}
          onChange={(event) => update({ title: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit();
            if (event.key === 'Escape') onClose();
          }}
          placeholder="Add title"
          className={cn(FIELD, 'mb-2 text-[13px] font-medium')}
        />

        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
          Calendar
        </label>
        <select
          value={form.calendarId}
          onChange={(event) => update({ calendarId: event.target.value })}
          className={cn(FIELD, 'mb-2')}
        >
          {CALENDARS.map((calendar) => (
            <option key={calendar.id} value={calendar.id}>
              {calendar.name}
            </option>
          ))}
        </select>

        <label className="mb-1 flex items-center gap-2 text-[11.5px] text-[rgb(var(--mac-text))]">
          <input
            type="checkbox"
            checked={form.allDay}
            onChange={(event) => toggleAllDay(event.target.checked)}
            className="accent-[var(--mac-accent)]"
          />
          All-day
        </label>

        <div className="mb-2 grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
              Starts
            </label>
            <input
              type="datetime-local"
              value={form.start}
              onChange={(event) => update({ start: event.target.value })}
              className={FIELD}
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
              Ends
            </label>
            <input
              type="datetime-local"
              value={form.end}
              onChange={(event) => update({ end: event.target.value })}
              className={FIELD}
            />
          </div>
        </div>

        <input
          value={form.location}
          onChange={(event) => update({ location: event.target.value })}
          placeholder="Location"
          className={cn(FIELD, 'mb-2')}
        />
        <textarea
          value={form.notes}
          onChange={(event) => update({ notes: event.target.value })}
          placeholder="Notes"
          rows={2}
          className={cn(FIELD, 'mb-2 resize-none')}
        />

        <div className="mt-1 flex items-center gap-2">
          {draft.id && (
            <button
              type="button"
              onClick={() => onDelete(draft.id)}
              aria-label="Delete event"
              className="flex h-[24px] w-[26px] items-center justify-center rounded-[6px] text-[#FF453A] hover:bg-[var(--mac-hover)]"
            >
              <Trash2 size={13} />
            </button>
          )}
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[7px] px-2.5 py-[5px] text-[11.5px] text-[rgb(var(--mac-text))] hover:bg-[var(--mac-hover)]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={submit}
              disabled={!form.title.trim()}
              className="rounded-[7px] bg-[var(--mac-accent)] px-3 py-[5px] text-[11.5px] font-medium text-white disabled:opacity-40"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
