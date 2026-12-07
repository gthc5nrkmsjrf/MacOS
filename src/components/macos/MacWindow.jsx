import { useRef } from 'react';
import { cn } from '@/lib/utils';

export default function MacWindow({
  win,
  focused,
  onFocus,
  onBounds,
  mobile,
  mobileHidden = false,
  children,
}) {
  const drag = useRef(null);
  const resize = useRef(null);

  const startDrag = (e) => {
    if (mobile || win.maximized || e.button !== 0) return;
    if (e.target.closest('[data-nodrag]') || !e.target.closest('[data-drag-handle]')) return;
    onFocus(win.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = win.x;
    const originY = win.y;
    drag.current = true;

    const move = (ev) => {
      const nx = Math.min(
        Math.max(originX + (ev.clientX - startX), -win.w + 160),
        window.innerWidth - 140,
      );
      const ny = Math.min(
        Math.max(originY + (ev.clientY - startY), 28),
        window.innerHeight - 96,
      );
      onBounds(win.id, { x: nx, y: ny });
    };
    const up = () => {
      drag.current = false;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const startResize = (e) => {
    e.stopPropagation();
    if (mobile || win.maximized) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const originW = win.w;
    const originH = win.h;
    resize.current = true;

    const move = (ev) => {
      onBounds(win.id, {
        w: Math.min(Math.max(originW + (ev.clientX - startX), 420), window.innerWidth - 20),
        h: Math.min(Math.max(originH + (ev.clientY - startY), 300), window.innerHeight - 110),
      });
    };
    const up = () => {
      resize.current = false;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const hidden = win.minimized || mobileHidden;

  const style = mobile
    ? { left: 0, right: 0, top: 30, bottom: 88, display: hidden ? 'none' : 'flex' }
    : win.maximized
      ? { left: 10, right: 10, top: 38, bottom: 104, display: hidden ? 'none' : 'flex' }
      : {
          left: win.x,
          top: win.y,
          width: win.w,
          height: win.h,
          display: hidden ? 'none' : 'flex',
        };

  return (
    <div
      onPointerDown={startDrag}
      onMouseDown={() => onFocus(win.id)}
      style={{ ...style, zIndex: win.z }}
      className={cn(
        'absolute min-h-0 flex-col overflow-hidden rounded-[12px] bg-[rgb(var(--mac-window))] mac-window-in',
        focused
          ? 'shadow-[var(--mac-shadow)] ring-1 ring-white/15'
          : 'shadow-[0_14px_40px_rgba(0,0,0,0.24),0_0_0_1px_rgba(0,0,0,0.18)]',
      )}
    >
      {children}
      {!mobile && !win.maximized && (
        <div
          data-nodrag
          onPointerDown={startResize}
          className="absolute bottom-0 right-0 z-20 h-4 w-4 cursor-nwse-resize"
        />
      )}
    </div>
  );
}
