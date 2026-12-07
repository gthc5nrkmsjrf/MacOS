import { useMemo, useState } from 'react';
import { Minus, Navigation, Plus, Star, X } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import MapSidebar from './maps/MapSidebar';
import MapCanvas from './maps/MapCanvas';
import { CATEGORIES, PLACES, categoryMeta } from '@/lib/mapsData';

export default function MapsApp({ controls }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedId, setSelectedId] = useState('central-park');
  const [route, setRoute] = useState(false);
  const [zoom, setZoom] = useState(1);

  const places = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PLACES.filter((place) => {
      const inCategory = category === 'all' || place.category === category;
      const inSearch =
        !term ||
        place.name.toLowerCase().includes(term) ||
        place.address.toLowerCase().includes(term);
      return inCategory && inSearch;
    });
  }, [query, category]);

  const selected = PLACES.find((place) => place.id === selectedId) || null;
  const meta = selected ? categoryMeta(selected.category) : null;

  const pick = (id) => {
    setSelectedId(id);
    setRoute(false);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Maps"
      />

      <div className="flex min-h-0 flex-1">
        <MapSidebar
          query={query}
          onQuery={setQuery}
          category={category}
          onCategory={(id) => setCategory(id)}
          places={places}
          selectedId={selectedId}
          onSelect={pick}
        />

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <MapCanvas
            places={places}
            selected={selected}
            onSelect={pick}
            zoom={zoom}
            route={route}
          />

          <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))]/90 shadow-lg backdrop-blur">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(2.4, Number((value + 0.35).toFixed(2))))}
              className="flex h-7 w-7 items-center justify-center text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
              aria-label="Zoom in"
            >
              <Plus size={14} />
            </button>
            <div className="h-px bg-[var(--mac-border)]" />
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(1, Number((value - 0.35).toFixed(2))))}
              className="flex h-7 w-7 items-center justify-center text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
              aria-label="Zoom out"
            >
              <Minus size={14} />
            </button>
          </div>

          {selected && (
            <div className="tahoe-card absolute bottom-3 left-3 w-[268px] rounded-2xl p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-[rgb(var(--mac-text))]">
                    {selected.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[rgb(var(--mac-text-2))]">
                    <span
                      className="h-[7px] w-[7px] rounded-full"
                      style={{ background: meta.color }}
                    />
                    {meta.name}
                    <span className="text-[rgb(var(--mac-text-3))]">·</span>
                    <Star size={10} className="fill-[#FF9F0A] text-[#FF9F0A]" />
                    {selected.rating}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded p-0.5 text-[rgb(var(--mac-text-3))] hover:bg-[var(--mac-hover)]"
                  aria-label="Close place"
                >
                  <X size={13} />
                </button>
              </div>

              <p className="mt-2 text-[11px] text-[rgb(var(--mac-text-2))]">{selected.address}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-[rgb(var(--mac-text-2))]">
                {selected.blurb}
              </p>

              <button
                type="button"
                onClick={() => setRoute((value) => !value)}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--mac-accent)] py-1.5 text-[11.5px] font-semibold text-white transition hover:brightness-105"
              >
                <Navigation size={12} />
                {route ? `${selected.distance} · ${selected.minutes} min` : 'Directions'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
