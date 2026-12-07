import { useState } from 'react';
import { Plus } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import RemindersSidebar from './reminders/RemindersSidebar';
import ReminderRow from './reminders/ReminderRow';
import ReminderEditor from './reminders/ReminderEditor';
import { LISTS, addReminder, deleteReminder, toggleReminder, useReminders } from '@/lib/remindersStore';

export default function RemindersApp({ controls }) {
  const items = useReminders();
  const [listId, setListId] = useState('reminders');
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);

  const list =
    listId === 'all'
      ? { id: 'all', name: 'All', color: '#0A84FF' }
      : LISTS.find((entry) => entry.id === listId) || LISTS[0];

  const visible = items.filter((item) => listId === 'all' || item.listId === listId);
  const open = visible.filter((item) => !item.completed);
  const done = visible.filter((item) => item.completed);
  const selected = items.find((item) => item.id === selectedId) || null;

  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    addReminder({ title: draft, listId: listId === 'all' ? 'reminders' : listId });
    setDraft('');
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Reminders"
        right={
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setDraft('');
            }}
            className="flex h-6 w-6 items-center justify-center rounded-md text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            aria-label="New reminder"
          >
            <Plus size={14} />
          </button>
        }
      />

      <div className="flex min-h-0 flex-1">
        <RemindersSidebar
          items={items}
          active={listId}
          onSelect={(id) => {
            setListId(id);
            setSelectedId(null);
          }}
        />

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-baseline justify-between px-6 pt-4">
            <h2 className="text-[22px] font-bold" style={{ color: list.color }}>
              {list.name}
            </h2>
            <span className="text-[11px] text-[rgb(var(--mac-text-3))]">{open.length} open</span>
          </div>

          <div className="mac-scroll min-h-0 flex-1 overflow-y-auto px-3 py-2">
            {open.map((reminder) => (
              <ReminderRow
                key={reminder.id}
                reminder={reminder}
                selected={reminder.id === selectedId}
                onSelect={() => setSelectedId(reminder.id)}
                onToggle={() => toggleReminder(reminder.id)}
                onDelete={() => {
                  deleteReminder(reminder.id);
                  if (reminder.id === selectedId) setSelectedId(null);
                }}
              />
            ))}

            {done.length > 0 && (
              <button
                type="button"
                onClick={() => setShowCompleted((value) => !value)}
                className="mt-2 flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[11.5px] font-medium text-[rgb(var(--mac-text-3))] hover:bg-[var(--mac-hover)]"
              >
                {showCompleted ? 'Hide' : 'Show'} Completed ({done.length})
              </button>
            )}

            {showCompleted &&
              done.map((reminder) => (
                <ReminderRow
                  key={reminder.id}
                  reminder={reminder}
                  selected={reminder.id === selectedId}
                  onSelect={() => setSelectedId(reminder.id)}
                  onToggle={() => toggleReminder(reminder.id)}
                  onDelete={() => deleteReminder(reminder.id)}
                />
              ))}

            {!visible.length && (
              <div className="flex flex-col items-center gap-1 py-16 text-center">
                <p className="text-[14px] font-medium text-[rgb(var(--mac-text))]">No Reminders</p>
                <p className="text-[12px] text-[rgb(var(--mac-text-3))]">
                  Add one with the field below.
                </p>
              </div>
            )}
          </div>

          <form
            onSubmit={submit}
            className="flex items-center gap-2 border-t border-[var(--mac-border)] px-4 py-2.5"
          >
            <Plus size={14} className="text-[rgb(var(--mac-text-3))]" />
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="New Reminder"
              className="flex-1 bg-transparent text-[13px] text-[rgb(var(--mac-text))] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
            />
          </form>
        </div>

        {selected && <ReminderEditor reminder={selected} onClose={() => setSelectedId(null)} />}
      </div>
    </div>
  );
}
