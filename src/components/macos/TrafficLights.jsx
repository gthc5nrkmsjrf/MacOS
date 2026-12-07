import { X, Minus, Maximize2 } from 'lucide-react';

export default function TrafficLights({ onClose, onMinimize, onZoom }) {
  return (
    <div className="group/lights flex shrink-0 items-center gap-[8px]" data-nodrag>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close window"
        className="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#FF5F56] ring-[0.5px] ring-black/20 transition hover:brightness-95"
      >
        <X
          className="h-[8px] w-[8px] text-black/55 opacity-0 transition-opacity group-hover/lights:opacity-100"
          strokeWidth={3}
        />
      </button>
      <button
        type="button"
        onClick={onMinimize}
        aria-label="Minimize window"
        className="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#FFBD2E] ring-[0.5px] ring-black/20 transition hover:brightness-95"
      >
        <Minus
          className="h-[8px] w-[8px] text-black/55 opacity-0 transition-opacity group-hover/lights:opacity-100"
          strokeWidth={3}
        />
      </button>
      <button
        type="button"
        onClick={onZoom}
        aria-label="Zoom window"
        className="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#27C93F] ring-[0.5px] ring-black/20 transition hover:brightness-95"
      >
        <Maximize2
          className="h-[7px] w-[7px] text-black/55 opacity-0 transition-opacity group-hover/lights:opacity-100"
          strokeWidth={3}
        />
      </button>
    </div>
  );
}
