import { Circle, CircleCheck } from 'lucide-react';
import { useReminders, toggleReminder } from '@/lib/remindersStore';
import { cn } from '@/lib/utils';

export default function PhoneReminders() {
  const items = useReminders();
  const open = items.filter((item) => !item.completed);

  return (
    <div className="flex flex-col gap-2 p-2.5">
      <p className="px-1 text-[10px] uppercase tracking-wide text-white/50">
        {open.length} open reminders
      </p>

      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => toggleReminder(item.id)}
          className="flex items-center gap-2 rounded-xl bg-white/12 px-2.5 py-2 text-left"
        >
          {item.completed ? (
            <CircleCheck size={14} className="shrink-0 text-[#5AC8FA]" />
          ) : (
            <Circle size={14} className="shrink-0 text-white/60" />
          )}
          <span
            className={cn(
              'min-w-0 flex-1 truncate text-[11.5px]',
              item.completed ? 'text-white/40 line-through' : 'text-white',
            )}
          >
            {item.title}
          </span>
        </button>
      ))}
    </div>
  );
}
