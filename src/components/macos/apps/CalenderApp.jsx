import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { addDays, addMonths, format, startOfWeek } from 'date-fns';
import WindowHeader from '../WindowHeader';
import CalendarSidebar from './calendar/CalendarSidebar';
import MonthView from './calendar/MonthView';
import TimeGridView from './calendar/TimeGridView';
import EventEditor from './calendar/EventEditor';
import { addEvent, deleteEvent, updateEvent, useCalendar } from '@/lib/calendarStore';
import { cn } from '@/lib/utils';

const VIEWS = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
];

function toLocalInput(date, hour = 9, minutes = 0) {
  const value = new Date(date);
  value.setHours(hour, minutes, 0, 0);
  const pad = (number) => String(number).padStart(2, '0');
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}T${pad(value.getHours())}:${pad(value.getMinutes())}`;
}

function oneHourLater(value) {
  const date = new Date(value);
  date.setHours(date.getHours() + 1);
  return toLocalInput(date, date.getHours(), date.getMinutes());
}

export default function CalendarApp({ controls }) {
  const data = useCalendar();
  const [cursor, setCursor] = useState(new Date());
  const [view, setView] = useState('month');
  const [editor, setEditor] = useState(null);

  const weekStart = startOfWeek(cursor, { weekStartsOn: 0 });
  const title =
    view === 'month'
      ? format(cursor, 'MMMM yyyy')
      : view === 'week'
        ? `${format(weekStart, 'MMM d')} – ${format(addDays(weekStart, 6), 'MMM d, yyyy')}`
        : format(cursor, 'EEEE, MMMM d');

  const step = (direction) => {
    if (view === 'month') setCursor(addMonths(cursor, direction));
    else setCursor(addDays(cursor, direction * (view === 'week' ? 7 : 1)));
  };

  const openNew = (date, hour = 9) => {
    const start = toLocalInput(date, hour);
    setEditor({
      title: '',
      calendarId: 'personal',
      start,
      end: oneHourLater(start),
      allDay: false,
      location: '',
      notes: '',
    });
  };

  const save = (form) => {
    if (form.id) updateEvent(form.id, form);
    else addEvent(form);
    setEditor(null);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2" data-nodrag>
          <div className="flex items-center rounded-[7px] bg-[var(--mac-hover)] p-0.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous"
              className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[rgb(var(--mac-panel))]"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next"
              className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[rgb(var(--mac-panel))]"
            >
              <ChevronRight size={13} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setCursor(new Date())}
            className="rounded-[6px] px-2 py-[3px] text-[11.5px] font-medium text-[rgb(var(--mac-text))] hover:bg-[var(--mac-hover)]"
          >
            Today
          </button>
          <span className="truncate text-[13px] font-semibold text-[rgb(var(--mac-text))]">{title}</span>

          <div className="ml-auto flex items-center gap-1.5">
            <div className="flex rounded-[7px] bg-[var(--mac-hover)] p-0.5">
              {VIEWS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setView(option.id)}
                  className={cn(
                    'rounded-[5px] px-2 py-[3px] text-[11px] transition',
                    view === option.id
                      ? 'bg-[rgb(var(--mac-panel))] font-medium text-[rgb(var(--mac-text))] shadow-sm'
                      : 'text-[rgb(var(--mac-text-2))]',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openNew(cursor)}
              aria-label="New event"
              className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-[var(--mac-accent)] text-white hover:brightness-105"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>
      </WindowHeader>

      <div className="flex min-h-0 flex-1">
        <CalendarSidebar hidden={data.hidden} />
        <div className="relative flex min-w-0 flex-1 flex-col">
          {view === 'month' ? (
            <MonthView
              cursor={cursor}
              events={data.events}
              hidden={data.hidden}
              onSelectDay={(day) => setCursor(day)}
              onOpenEvent={(event) => setEditor({ ...event })}
              onCreateAt={(day) => openNew(day)}
            />
          ) : (
            <TimeGridView
              cursor={cursor}
              days={view === 'week' ? 7 : 1}
              events={data.events}
              hidden={data.hidden}
              onOpenEvent={(event) => setEditor({ ...event })}
              onCreateAt={(day, hour) => openNew(day, hour)}
            />
          )}

          {editor && (
            <EventEditor
              draft={editor}
              onClose={() => setEditor(null)}
              onSave={save}
              onDelete={(id) => {
                deleteEvent(id);
                setEditor(null);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
