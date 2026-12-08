import { useState } from 'react';

export default function PowerDialog({ kind, onCancel, onConfirm }) {
  const [reopen, setReopen] = useState(true);
  const restart = kind === 'restart';

  return (
    <div className="fixed inset-0 z-[940] flex items-center justify-center bg-black/20 mac-fade-in">
      <div className="w-[330px] overflow-hidden rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] text-[rgb(var(--mac-text))] shadow-[0_30px_70px_rgba(0,0,0,0.42)] mac-sheet-in">
        <div className="px-4 pb-3 pt-4">
          <p className="text-[12.5px] leading-relaxed">
            Are you sure you want to {restart ? 'restart' : 'shut down'} your computer now?
          </p>
          <label className="mt-3 flex items-center gap-2 text-[11.5px] text-[rgb(var(--mac-text-2))]">
            <input
              type="checkbox"
              checked={reopen}
              onChange={(event) => setReopen(event.target.checked)}
              style={{ accentColor: 'var(--mac-accent)' }}
              className="h-[12px] w-[12px]"
            />
            Reopen windows when logging back in
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-4 py-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-[24px] rounded-[6px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-3 text-[12px] font-medium hover:bg-[var(--mac-hover)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[24px] rounded-[6px] bg-[var(--mac-accent)] px-3 text-[12px] font-medium text-white hover:opacity-90"
          >
            {restart ? 'Restart' : 'Shut Down'}
          </button>
        </div>
      </div>
    </div>
  );
}
