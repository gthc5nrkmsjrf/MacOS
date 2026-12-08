import { Play } from 'lucide-react';
import ShortcutGlyph from './ShortcutGlyph';
import { cn } from '@/lib/utils';

export default function ShortcutTile({ shortcut, active, onSelect, onRun }) {
  return (
    <div
      onClick={onSelect}
      onDoubleClick={onRun}
      className={cn(
        'group cursor-default rounded-xl border p-3 transition',
        active
          ? 'border-[var(--mac-accent)] bg-[var(--mac-hover)]'
          : 'border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] hover:bg-[var(--mac-hover)]',
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-[10px] text-white shadow-sm"
          style={{ background: shortcut.color }}
        >
          <ShortcutGlyph glyph={shortcut.glyph} className="h-4 w-4" />
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRun();
          }}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--mac-hover)] text-[rgb(var(--mac-text-2))] opacity-0 transition group-hover:opacity-100"
          aria-label="Run shortcut"
        >
          <Play size={10} className="fill-current" />
        </button>
      </div>
      <p className="mt-2 truncate text-[12.5px] font-medium text-[rgb(var(--mac-text))]">
        {shortcut.name}
      </p>
      <p className="text-[10.5px] text-[rgb(var(--mac-text-3))]">
        {shortcut.actions.length} {shortcut.actions.length === 1 ? 'action' : 'actions'}
      </p>
    </div>
  );
}
