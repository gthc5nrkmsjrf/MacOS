import { useEffect, useRef } from 'react';
import { addDays, format, isSameDay, startOfWeek } from 'date-fns';
import { calendarColor } from '@/lib/calendarStore';
import { cn } from '@/lib/utils';

const HOURS = Array.from({ length: 24 }, (_, index) => index);
const ROW = 42;

export default function TimeGridView({
  cursor,
  days,
  events,
  hidden,
  onOpenEvent,
  onCreateAt,
}) {
  const scrollRef = useRef(null);
  const start = days === 7 ? startOfWeek(cursor, { weekStartsOn: 0 }) : cursor;
  const columns = Array.from({ length: days }, (_, index) => addDays(start, index));
  const visibleEvents = events.filter((event) => !hidden.includes(event.calendarId));
  const allDayEvents = visibleEvents.filter(
    (event) =>
      event.allDay &&
      columns.some((day) => format(day, 'yyyy-MM-dd') === event.start.slice(0, 10)),
  );

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 7 * ROW;
  }, [days, cursor]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 border-b border-[var(--mac-border)]">
        <div className="w-[46px] shrink-0" />
        {columns.map((day) => (
          <div
            key={day.toISOString()}
            className="flex-1 border-l border-[var(--mac-border)] py-1 text-center"
          >
            <div className="text-[10px] uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
              {format(day, 'EEE')}
            </div>
            <div
              className={cn(
                'mx-auto mt-0.5 flex h-[19px] w-[19px] items-center justify-center rounded-full text-[11.5px] font-medium tabular-nums',
                isSameDay(day, new Date())
                  ? 'bg-[var(--mac-accent)] text-white'
                  : 'text-[rgb(var(--mac-text))]',
              )}
            >
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {allDayEvents.length > 0 && (
        <div className="flex shrink-0 border-b border-[var(--mac-border)] bg-[var(--mac-hover)]">
          <div className="w-[46px] shrink-0 py-1 pr-1.5 text-right text-[9px] text-[rgb(var(--mac-text-3))]">
            all-day
          </div>
          <div className="flex flex-1 gap-1 px-1 py-1">
            {allDayEvents.map((event) => {
              const color = calendarColor(event.calendarId);
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onOpenEvent(event)}
                  className="max-w-[160px] truncate rounded-[4px] px-1.5 py-[1px] text-[9.5px] font-medium"
                  style={{ backgroundColor: `${color}22`, color }}
                >
                  {event.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto mac-scroll">
        <div className="flex">
          <div className="w-[46px] shrink-0">
            {HOURS.map((hour) => (
              <div key={hour} className="relative" style={{ height: ROW }}>
                <span className="absolute right-1.5 top-0 -translate-y-1/2 text-[9.5px] text-[rgb(var(--mac-text-3))]">
                  {format(new Date(2026, 0, 1, hour), 'h a')}
                </span>
              </div>
            ))}
          </div>

          {columns.map((day) => {
            const key = format(day, 'yyyy-MM-dd');
            const dayEvents = visibleEvents.filter(
              (event) => !event.allDay && event.start.slice(0, 10) === key,
            );
            return (
              <div key={key} className="relative flex-1 border-l border-[var(--mac-border)]">
                {HOURS.map((hour) => (
                  <button
                    key={hour}
                    type="button"
                    onClick={() => onCreateAt(day, hour)}
                    aria-label={`Add event at ${hour}:00`}
                    className="block w-full border-b border-[var(--mac-border)] transition hover:bg-[var(--mac-hover)]"
                    style={{ height: ROW }}
                  />
                ))}

                {dayEvents.map((event) => {
                  const startDate = new Date(event.start);
                  const endDate = new Date(event.end);
                  const top = (startDate.getHours() + startDate.getMinutes() / 60) * ROW;
                  const height = Math.max(19, ((endDate - startDate) / 3600000) * ROW);
                  const color = calendarColor(event.calendarId);
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => onOpenEvent(event)}
                      className="absolute left-0.5 right-0.5 overflow-hidden rounded-[5px] px-1.5 py-0.5 text-left"
                      style={{
                        top,
                        height,
                        backgroundColor: `${color}26`,
                        borderLeft: `2.5px solid ${color}`,
                      }}
                    >
                      <span
                        className="block truncate text-[9.5px] font-semibold"
                        style={{ color }}
                      >
                        {event.title}
                      </span>
                      <span className="block truncate text-[9px] text-[rgb(var(--mac-text-2))]">
                        {format(startDate, 'h:mm a')}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
