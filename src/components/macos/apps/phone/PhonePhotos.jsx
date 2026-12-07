import { useState } from 'react';
import { X } from 'lucide-react';
import { usePhotos } from '@/lib/photosStore';

export default function PhonePhotos() {
  const photos = usePhotos();
  const [active, setActive] = useState(null);

  return (
    <div className="relative h-full">
      <div className="grid grid-cols-3 gap-1 p-1.5">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActive(photo)}
            className="aspect-square overflow-hidden rounded-md bg-white/10"
          >
            <img src={photo.url} alt={photo.title} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {!photos.length && (
        <p className="px-3 py-6 text-center text-[11px] text-white/60">No photos yet</p>
      )}

      {active && (
        <div className="absolute inset-0 z-10 flex flex-col bg-black">
          <div className="flex items-center justify-between px-2 py-1.5">
            <span className="truncate text-[10.5px] text-white/80">{active.title}</span>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="text-white/80"
            >
              <X size={14} />
            </button>
          </div>
          <img src={active.url} alt={active.title} className="min-h-0 flex-1 object-contain" />
        </div>
      )}
    </div>
  );
}
