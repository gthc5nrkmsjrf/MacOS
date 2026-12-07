import { useEffect, useRef, useState } from 'react';

export default function PromptDialog({
  title = 'Rename',
  message,
  initialValue = '',
  confirmLabel = 'OK',
  onConfirm,
  onCancel,
}) {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const submit = () => {
    if (!value.trim()) return;
    onConfirm(value.trim());
  };

  return (
    <div
      className="fixed inset-0 z-[930] flex items-center justify-center bg-black/25 mac-fade-in"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div className="w-[300px] overflow-hidden rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] text-[rgb(var(--mac-text))] shadow-[0_30px_70px_rgba(0,0,0,0.4)] mac-sheet-in">
        <div className="px-4 pb-2 pt-4">
          <div className="text-[13px] font-semibold">{title}</div>
          {message && (
            <p className="mt-1 text-[11.5px] leading-snug text-[rgb(var(--mac-text-2))]">{message}</p>
          )}
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit();
              if (event.key === 'Escape') onCancel();
            }}
            className="mt-3 h-[24px] w-full rounded-[5px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 text-[12px] outline-none focus:border-[var(--mac-accent)] focus:ring-2 focus:ring-[var(--mac-accent)]"
          />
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
            onClick={submit}
            className="h-[24px] rounded-[6px] bg-[var(--mac-accent)] px-3 text-[12px] font-medium text-white hover:opacity-90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
