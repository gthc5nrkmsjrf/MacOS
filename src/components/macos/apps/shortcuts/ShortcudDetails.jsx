import { Check, Play, Trash2 } from 'lucide-react';
import ShortcutGlyph from './ShortcutGlyph';
import { describeAction } from '@/lib/shortcutsStore';
import { cn } from '@/lib/utils';

export default function ShortcutDetail({ shortcut, log, running, onRun, onDelete }) {
  return (
    <div className="hidden w-[262px] shrink-0 flex-col gap-3 border-l border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-4 md:flex">
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow"
          style={{ background: shortcut.color }}
        >
          <ShortcutGlyph glyph={shortcut.glyph} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-[rgb(var(--mac-text))]">
            {shortcut.name}
          </p>
          <p className="text-[10.5px] text-[rgb(var(--mac-text-3))]">Shortcut</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRun}
        className="flex items-center justify-center gap-1.5 rounded-lg bg-[var(--mac-accent)] py-2 text-[12px] font-semibold text-white transition hover:brightness-105 disabled:opacity-60"
        disabled={running}
      >
        <Play size={12} className="fill-current" />
        {running ? 'Running…' : 'Run Shortcut'}
      </button>

      <div>
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
          Actions
        </p>
        <div className="flex flex-col gap-1">
          {shortcut.actions.map((action, index) => (
            <div
              key={`${action.type}-${index}`}
              className="flex items-start gap-2 rounded-md bg-[var(--mac-hover)] px-2 py-1.5"
            >
              <span className="mt-[3px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--mac-accent)]" />
              <span className="text-[11px] leading-snug text-[rgb(var(--mac-text-2))]">
                {describeAction(action)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {log.length > 0 && (
        <div className="rounded-lg border border-[var(--mac-border)] p-2">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
            Last run
          </p>
          {log.map((entry, index) => (
            <p
              key={`${entry}-${index}`}
              className={cn('flex items-center gap-1.5 text-[11px] text-[rgb(var(--mac-text-2))]')}
            >
              <Check size={10} className="text-[#30D158]" />
              {entry}
            </p>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onDelete}
        className="mt-auto flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium text-[#FF453A] hover:bg-[var(--mac-hover)]"
      >
        <Trash2 size={11} />
        Delete Shortcut
      </button>
    </div>
  );
}
