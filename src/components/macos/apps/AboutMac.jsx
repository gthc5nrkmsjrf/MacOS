import AppleLogo from '../AppleLogo';
import WindowHeader from '../WindowHeader';

export default function AboutMac({ controls, onOpenSettings }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="About This Mac"
      />

      <div className="flex min-h-0 flex-1 flex-col items-center px-6 py-4 text-center">
        <AppleLogo className="mt-1 h-10 w-10 text-[rgb(var(--mac-text))]" />
        <h2 className="mt-3 text-[19px] font-semibold tracking-tight">MacBook Pro</h2>
        <p className="mt-1 text-[11.5px] text-[rgb(var(--mac-text-2))]">14-inch, 2024</p>

        <dl className="mt-4 w-full max-w-[300px] space-y-1 text-left text-[11.5px]">
          {[
            ['Chip', 'Apple M4 Pro'],
            ['Memory', '24 GB'],
            ['Startup disk', 'Macintosh HD'],
            ['Serial number', 'C02Z4SEQUOIA'],
            ['macOS', 'Sequoia 15.6'],
          ].map(([term, value]) => (
            <div key={term} className="flex items-baseline justify-between gap-3">
              <dt className="text-[rgb(var(--mac-text-2))]">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={onOpenSettings}
          className="mt-4 rounded-[6px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-3 py-1 text-[11.5px] font-medium hover:bg-[var(--mac-hover)]"
        >
          More Info…
        </button>
      </div>
    </div>
  );
}
