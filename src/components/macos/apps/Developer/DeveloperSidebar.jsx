import { BookOpen, LayoutGrid, ShieldCheck, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const SECTIONS = [
  { id: 'account', name: 'Account', icon: User },
  { id: 'apps', name: 'Apps', icon: LayoutGrid },
  { id: 'certificates', name: 'Certificates', icon: ShieldCheck },
  { id: 'resources', name: 'Resources', icon: BookOpen },
];

export default function DeveloperSidebar({ section, onSelect }) {
  return (
    <div className="hidden w-[178px] shrink-0 flex-col gap-0.5 border-r border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))]/50 p-2 sm:flex">
      <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
        Apple Developer
      </p>
      {SECTIONS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={cn(
            'flex items-center gap-2 rounded-md px-2 py-[6px] text-left text-[12px] transition',
            section === item.id
              ? 'bg-[var(--mac-select)] font-medium text-[rgb(var(--mac-text))]'
              : 'text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]',
          )}
        >
          <item.icon size={13} className="shrink-0" />
          {item.name}
        </button>
      ))}
    </div>
  );
}
