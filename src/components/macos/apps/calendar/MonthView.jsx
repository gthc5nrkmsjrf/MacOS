import { addDays, format, isSameDay, isSameMonth, startOfMonth, startOfWeek } from 'date-fns';
import { calendarColor } from '@/lib/calendarStore';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MonthView({ cursor, events, hidden, onSelectDay, onOpenEvent, onCreateAt }) {
  const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 0 });
  const days = Array.from({ length: 42 }, (_, index) => addDays(start, index));
  const today = new Date();
  const visibleEvents = events.filter((event) => !hidden.includes(event.calendarId));

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid shrink-0 grid-cols-7 border-b border-[var(--mac-border)]">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-center text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-7 grid-rows-6">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const dayEvents = visibleEvents
            .filter((event) => event.start.slice(0, 10) === key)
            .sort((a, b) => a.start.localeCompare(b.start));
          const outside = !isSameMonth(day, cursor);
          const isToday = isSameDay(day, today);

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectDay(day)}
              onDoubleClick={() => onCreateAt(day)}
              className={cn(
                'flex min-h-0 flex-col gap-0.5 overflow-hidden border-b border-r border-[var(--mac-border)] p-1 text-left transition hover:bg-[var(--mac-hover)]',
                outside && 'bg-black/[0.015] opacity-55',
              )}
            >
              <span className="flex shrink-0 justify-end">
                <span
                  className={cn(
                    'flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[10.5px] font-medium tabular-nums',
                    isToday
                      ? 'bg-[var(--mac-accent)] text-white'
                      : 'text-[rgb(var(--mac-text-2))]',
                  )}
                >
                  {day.getDate() === 1 ? format(day, 'MMM d') : format(day, 'd')}
                </span>
              </span>

              <span className="flex min-h-0 flex-col gap-0.5 overflow-hidden">
                {dayEvents.slice(0, 3).map((event) => {
                  const color = calendarColor(event.calendarId);
                  return (
                    <span
                      key={event.id}
                      role="button"
                      tabIndex={-1}
                      onClick={(clickEvent) => {
                        clickEvent.stopPropagation();
                        onOpenEvent(event);
                      }}
                      className="truncate rounded-[4px] px-1 py-[1px] text-[9.5px] font-medium"
                      style={{ backgroundColor: `${color}22`, color }}
                    >
                      {event.allDay ? '' : `${format(new Date(event.start), 'h:mm')} `}
                      {event.title}
                    </span>
                  );
                })}
                {dayEvents.length > 3 && (
                  <span className="px-1 text-[9px] text-[rgb(var(--mac-text-3))]">
                    +{dayEvents.length - 3} more
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
