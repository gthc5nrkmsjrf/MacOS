import { Check } from 'lucide-react';
import { CALENDARS, toggleCalendar } from '@/lib/calendarStore';

export default function CalendarSidebar({ hidden }) {
  return (
    <aside className="tahoe-pane hidden w-[164px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-[var(--mac-border)] p-3 mac-scroll sm:flex">
      <div>
        <div className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
          iCloud
        </div>
        {CALENDARS.map((calendar) => {
          const visible = !hidden.includes(calendar.id);
          return (
            <button
              key={calendar.id}
              type="button"
              onClick={() => toggleCalendar(calendar.id)}
              className="flex w-full items-center gap-2 rounded-[6px] px-1.5 py-1 text-left hover:bg-[var(--mac-hover)]"
            >
              <span
                className="flex h-[13px] w-[13px] shrink-0 items-center justify-center rounded-[4px]"
                style={{
                  backgroundColor: visible ? calendar.color : 'transparent',
                  border: `1.5px solid ${calendar.color}`,
                }}
              >
                {visible && <Check size={8} strokeWidth={4} className="text-white" />}
              </span>
              <span className="truncate text-[12px] text-[rgb(var(--mac-text))]">{calendar.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto rounded-[9px] bg-[var(--mac-hover)] px-2 py-1.5 text-[10px] leading-snug text-[rgb(var(--mac-text-3))]">
        Click a day to jump to it. Double-click to add an event.
      </div>
    </aside>
  );
}
