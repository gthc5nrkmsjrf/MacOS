import { useState } from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { SITES } from '@/lib/safariSites';
import { getWallpaper } from '@/lib/wallpapers';
import { useMacSettings } from '@/lib/macSettings';
import { cn } from '@/lib/utils';

const READING = [
  {
    key: 'wiki',
    title: 'macOS Sequoia: what changed',
    desc: 'Window tiling, iPhone Mirroring, the Passwords app and a quieter Safari.',
  },
  {
    key: 'surface',
    title: 'Hanjo, by Toshio Hosokawa',
    desc: 'A score that breathes, reviewed from the third row of the concert hall.',
  },
];

const TRACKERS = [
  ['googletagmanager.com', 11],
  ['doubleclick.net', 6],
  ['facebook.net', 4],
  ['scorecardresearch.com', 2],
];

export default function StartPage({ onOpen }) {
  const [settings] = useMacSettings();
  const [showTrackers, setShowTrackers] = useState(false);

  return (
    <div className="relative h-full overflow-y-auto mac-scroll">
      <div className="absolute inset-0 bg-cover bg-center" style={getWallpaper(settings.wallpaper).style} />
      <div className="absolute inset-0 bg-[var(--mac-veil)] backdrop-blur-[18px]" />

      <div className="relative mx-auto w-full max-w-[860px] px-6 py-7">
        <section className="mb-7">
          <h2 className="mb-3 text-[13px] font-semibold text-[rgb(var(--mac-text))]">Favorites</h2>
          <div className="grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-6">
            {SITES.map((site) => (
              <button
                key={site.key}
                type="button"
                onClick={() => onOpen(site.key)}
                className="group flex flex-col items-center gap-2"
              >
                <span
                  className={cn(
                    'flex h-[58px] w-[58px] items-center justify-center rounded-[13px] bg-gradient-to-br text-[23px] font-semibold text-white shadow-[0_4px_10px_rgba(0,0,0,0.18)] ring-1 ring-black/5 transition-transform group-hover:scale-[1.04]',
                    site.tint,
                  )}
                >
                  {site.glyph}
                </span>
                <span className="w-full truncate text-center text-[11px] text-[rgb(var(--mac-text-2))]">
                  {site.short}
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <section className="rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold">
              <ShieldCheck size={13} className="text-emerald-500" /> Privacy Report
            </div>
            <div className="flex items-end gap-4">
              <div>
                <div className="text-[24px] font-semibold leading-none text-emerald-500">81</div>
                <div className="mt-1 text-[10.5px] leading-tight text-[rgb(var(--mac-text-3))]">
                  Trackers prevented from profiling you
                </div>
              </div>
              <div>
                <div className="text-[24px] font-semibold leading-none text-emerald-500">94%</div>
                <div className="mt-1 text-[10.5px] leading-tight text-[rgb(var(--mac-text-3))]">
                  Websites that contacted trackers
                </div>
              </div>
            </div>

            {showTrackers && (
              <div className="mt-2.5 space-y-1">
                {TRACKERS.map(([domain, count]) => (
                  <div
                    key={domain}
                    className="flex items-center justify-between gap-2 rounded-[5px] bg-[var(--mac-hover)] px-2 py-1 text-[10.5px]"
                  >
                    <span className="truncate">{domain}</span>
                    <span className="shrink-0 tabular-nums text-[rgb(var(--mac-text-3))]">
                      {count} site{count === 1 ? '' : 's'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowTrackers((value) => !value)}
              className="mt-2 text-[10.5px] font-medium text-[var(--mac-accent)] hover:underline"
            >
              {showTrackers ? 'Show less' : 'Show more'}
            </button>
          </section>

          <section className="rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-3.5">
            <div className="mb-1.5 text-[12px] font-semibold">Reading List</div>
            <div className="divide-y divide-[var(--mac-border)]">
              {READING.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onOpen(item.key)}
                  className="flex w-full items-start justify-between gap-2 py-1.5 text-left"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[11.5px] font-medium">{item.title}</span>
                    <span className="mt-0.5 block line-clamp-2 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">
                      {item.desc}
                    </span>
                  </span>
                  <ChevronRight size={12} className="mt-0.5 shrink-0 text-[rgb(var(--mac-text-3))]" />
                </button>
              ))}
            </div>
          </section>
        </div>

        <p className="mt-5 text-center text-[10.5px] text-[rgb(var(--mac-text-3))]">
          Safari prevents trackers from profiling you.
        </p>
      </div>
    </div>
  );
}
