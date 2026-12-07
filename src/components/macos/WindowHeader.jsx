import TrafficLights from './TrafficLights';
import { cn } from '@/lib/utils';

export default function WindowHeader({
  title,
  onClose,
  onMinimize,
  onZoom,
  right,
  children,
  className,
}) {
  return (
    <div
      data-drag-handle
      className={cn(
        'flex h-[38px] shrink-0 select-none items-center gap-3 border-b border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3 backdrop-blur-xl',
        className,
      )}
    >
      <TrafficLights onClose={onClose} onMinimize={onMinimize} onZoom={onZoom} />
      {children ? (
        <div className="flex min-w-0 flex-1 items-center gap-3">{children}</div>
      ) : (
        <div className="flex-1 truncate text-center text-[13px] font-medium text-[rgb(var(--mac-text-2))]">
          {title}
        </div>
      )}
      {right}
    </div>
  );
}
