import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

export default function ContextMenu({ x, y, items, onClose }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ left: x, top: y });

  useLayoutEffect(() => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      left: Math.min(x, window.innerWidth - rect.width - 8),
      top: Math.min(y, window.innerHeight - rect.height - 8),
    });
  }, [x, y]);

  useEffect(() => {
    const close = (event) => {
      if (ref.current && ref.current.contains(event.target)) return;
      onClose();
    };
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onClose);
    };
  }, [onClose]);

  const host =
    typeof document === 'undefined' ? null : document.querySelector('.mac-desktop');

  return createPortal(
    <div
      ref={ref}
      style={{ left: pos.left, top: pos.top }}
      onContextMenu={(event) => event.preventDefault()}
      className="fixed z-[950] min-w-[196px] rounded-[8px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-1 text-[12.5px] text-[rgb(var(--mac-text))] shadow-[0_18px_45px_rgba(0,0,0,0.32)] backdrop-blur-2xl mac-menu-in"
    >
      {items.map((item, index) =>
        item.separator ? (
          <div key={`sep-${index}`} className="my-1 h-px bg-[var(--mac-border)]" />
        ) : (
          <button
            key={item.label}
            type="button"
            disabled={item.disabled}
            onClick={() => {
              onClose();
              item.onSelect?.();
            }}
            className={cn(
              'flex w-full items-center justify-between gap-6 rounded-[5px] px-2.5 py-[5px] text-left disabled:opacity-40',
              item.danger
                ? 'text-[#FF453A] hover:bg-[#FF453A] hover:text-white'
                : 'hover:bg-[var(--mac-accent)] hover:text-white',
            )}
          >
            <span className="truncate">{item.label}</span>
            {item.shortcut && <span className="text-[11.5px] opacity-50">{item.shortcut}</span>}
          </button>
        ),
      )}
    </div>,
    host || document.body,
  );
}
