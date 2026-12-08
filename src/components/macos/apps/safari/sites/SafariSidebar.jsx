import { BookOpen, Clock, Star, X } from 'lucide-react';
import { SITES } from '@/lib/safariSites';

const READING = [
  {
    key: 'wiki',
    title: 'macOS Sequoia: what changed',
    desc: 'Window tiling, iPhone Mirroring and the new Passwords app.',
  },
  {
    key: 'surface',
    title: 'Hanjo, by Toshio Hosokawa',
    desc: 'A slow, breathing score for the concert hall.',
  },
  {
    key: 'recipe',
    title: 'Paso Uno: Prepara la masa',
    desc: 'The quiet patience of a good tortilla de patatas.',
  },
];

const ICLOUD_TABS = ['apple.com — MacBook Pro', 'surfacemag.com — Hanjo', 'youtube.com — Live'];

export default function SafariSidebar({ onOpen, onClose }) {
  return (
    <aside className="hidden w-[214px] shrink-0 flex-col overflow-y-auto border-r border-[var(--mac-border)] bg-[rgb(var(--mac-sidebar))] px-2.5 py-3 mac-scroll sm:flex">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
          Favorites
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide sidebar"
          className="rounded p-0.5 text-[rgb(var(--mac-text-3))] hover:bg-[var(--mac-hover)]"
        >
          <X size={11} />
        </button>
      </div>
      <div className="space-y-0.5">
        {SITES.map((site) => (
          <button
            key={site.key}
            type="button"
            onClick={() => onOpen({ type: 'site', key: site.key })}
            className="flex w-full items-center gap-2 rounded-[5px] px-1.5 py-[4px] text-left text-[12px] hover:bg-[var(--mac-hover)]"
          >
            <span className={`flex h-[17px] w-[17px] items-center justify-center rounded-[4px] bg-gradient-to-br ${site.tint} text-[9px] font-semibold text-white`}>
              {site.glyph}
            </span>
            <span className="truncate">{site.short}</span>
          </button>
        ))}
      </div>

      <div className="mb-1 mt-4 flex items-center gap-1.5 px-1 text-[10.5px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
        <Star size={10} /> Reading List
      </div>
      <div className="space-y-0.5">
        {READING.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onOpen({ type: 'site', key: item.key })}
            className="w-full rounded-[5px] px-1.5 py-[5px] text-left hover:bg-[var(--mac-hover)]"
          >
            <span className="block truncate text-[11.5px] font-medium">{item.title}</span>
            <span className="block truncate text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {item.desc}
            </span>
          </button>
        ))}
      </div>

      <div className="mb-1 mt-4 flex items-center gap-1.5 px-1 text-[10.5px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
        <BookOpen size={10} /> iCloud Tabs
      </div>
      <div className="space-y-0.5">
        {ICLOUD_TABS.map((tab) => (
          <div
            key={tab}
            className="flex items-center gap-1.5 rounded-[5px] px-1.5 py-[4px] text-[11.5px] text-[rgb(var(--mac-text-2))]"
          >
            <Clock size={10} className="shrink-0" />
            <span className="truncate">{tab}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
