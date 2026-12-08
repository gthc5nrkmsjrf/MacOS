import { cn } from '@/lib/utils';

export function PaneHeader({ title, description }) {
  return (
    <div className="px-5 pb-1 pt-4">
      <h2 className="text-[15px] font-semibold text-[rgb(var(--mac-text))]">{title}</h2>
      {description && (
        <p className="mt-1 max-w-[520px] text-[11.5px] leading-snug text-[rgb(var(--mac-text-2))]">
          {description}
        </p>
      )}
    </div>
  );
}

export function Group({ children, footer }) {
  return (
    <div className="mx-5 mt-3">
      <div className="overflow-hidden rounded-[10px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] divide-y divide-[var(--mac-border)]">
        {children}
      </div>
      {footer && (
        <p className="px-1 pt-1.5 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">{footer}</p>
      )}
    </div>
  );
}

export function Row({ label, description, children, icon, className }) {
  return (
    <div className={cn('flex items-center gap-3 px-3 py-[9px]', className)}>
      {icon && <span className="shrink-0">{icon}</span>}
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] text-[rgb(var(--mac-text))]">{label}</div>
        {description && (
          <div className="mt-0.5 text-[10.5px] leading-snug text-[rgb(var(--mac-text-2))]">
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-[21px] w-[37px] shrink-0 rounded-full transition-colors',
        checked ? 'bg-[var(--mac-accent)]' : 'bg-[rgba(120,120,128,0.28)]',
      )}
    >
      <span
        className={cn(
          'absolute top-[2px] h-[17px] w-[17px] rounded-full bg-white shadow transition-all',
          checked ? 'left-[18px]' : 'left-[2px]',
        )}
      />
    </button>
  );
}

export function Slider({ value, min = 0, max = 100, step = 1, onChange, className }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      style={{ accentColor: 'var(--mac-accent)' }}
      className={cn('h-1 w-[150px] cursor-pointer', className)}
    />
  );
}

export function Segmented({ options, value, onChange }) {
  return (
    <div className="flex shrink-0 rounded-[6px] bg-[var(--mac-hover)] p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'h-[20px] rounded-[4px] px-2 text-[11px] transition',
            value === option.value
              ? 'bg-[rgb(var(--mac-panel))] font-medium shadow-sm'
              : 'text-[rgb(var(--mac-text-2))] hover:text-[rgb(var(--mac-text))]',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Select({ value, onChange, options, className }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        'h-[22px] shrink-0 rounded-[5px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-1.5 text-[11.5px] text-[rgb(var(--mac-text))] outline-none',
        className,
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function ActionButton({ children, onClick, variant = 'default' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'h-[22px] shrink-0 rounded-[6px] px-2.5 text-[11.5px] font-medium transition',
        variant === 'primary'
          ? 'bg-[var(--mac-accent)] text-white hover:opacity-90'
          : 'border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] hover:bg-[var(--mac-hover)]',
      )}
    >
      {children}
    </button>
  );
}
