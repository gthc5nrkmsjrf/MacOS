import { Search, Star } from 'lucide-react';
import { CATEGORIES, categoryMeta } from '@/lib/mapsData';
import { cn } from '@/lib/utils';

export default function MapSidebar({ query, onQuery, category, onCategory, places, selectedId, onSelect }) {
  return (
    <div className="hidden w-[272px] shrink-0 flex-col border-r border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] sm:flex">
      <div className="p-3">
        <div className="flex h-8 items-center gap-2 rounded-lg bg-[var(--mac-hover)] px-2">
          <Search size={13} className="shrink-0 text-[rgb(var(--mac-text-3))]" />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search Maps"
            className="w-full bg-transparent text-[12px] text-[rgb(var(--mac-text))] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
          />
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onCategory(item.id)}
              className={cn(
                'rounded-full px-2 py-[3px] text-[10.5px] font-medium transition',
                category === item.id
                  ? 'text-white'
                  : 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text-2))]',
              )}
              style={category === item.id ? { background: item.color } : undefined}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mac-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
          Places · {places.length}
        </p>
        {places.map((place) => {
          const meta = categoryMeta(place.category);
          return (
            <button
              key={place.id}
              type="button"
              onClick={() => onSelect(place.id)}
              className={cn(
                'flex w-full items-start gap-2 rounded-lg px-2 py-[7px] text-left transition',
                selectedId === place.id ? 'bg-[var(--mac-select)]' : 'hover:bg-[var(--mac-hover)]',
              )}
            >
              <span
                className="mt-[5px] h-[7px] w-[7px] shrink-0 rounded-full"
                style={{ background: meta.color }}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] text-[rgb(var(--mac-text))]">
                  {place.name}
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-[10.5px] text-[rgb(var(--mac-text-3))]">
                  {meta.name}
                  <Star size={9} className="fill-[#FF9F0A] text-[#FF9F0A]" />
                  {place.rating}
                </span>
              </span>
            </button>
          );
        })}

        {!places.length && (
          <p className="px-2 py-4 text-[12px] text-[rgb(var(--mac-text-3))]">No places found</p>
        )}
      </div>
    </div>
  );
}
