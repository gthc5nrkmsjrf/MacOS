import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Image as ImageIcon,
  Images,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import WindowHeader from '../WindowHeader';
import CameraCapture from './photos/CameraCapture';
import { addPhoto, deletePhoto, toggleFavorite, usePhotos } from '@/lib/photosStore';
import { readFileAsDataUrl, toStoredImage } from '@/lib/imageUtils';
import { cn } from '@/lib/utils';

const SECTIONS = [
  { id: 'library', name: 'Library', icon: Images },
  { id: 'favorites', name: 'Favorites', icon: Heart },
  { id: 'recents', name: 'Recents', icon: ImageIcon },
];

export default function PhotosApp({ controls }) {
  const photos = usePhotos();
  const [section, setSection] = useState('library');
  const [viewerId, setViewerId] = useState(null);
  const [camera, setCamera] = useState(false);
  const [importing, setImporting] = useState(false);
  const fileRef = useRef(null);

  const visible = useMemo(() => {
    if (section === 'favorites') return photos.filter((photo) => photo.favorite);
    if (section === 'recents') return photos.slice(0, 8);
    return photos;
  }, [photos, section]);

  const viewerIndex = visible.findIndex((photo) => photo.id === viewerId);
  const viewer = viewerIndex >= 0 ? visible[viewerIndex] : null;

  useEffect(() => {
    if (!viewer) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setViewerId(null);
      if (event.key === 'ArrowRight' && visible.length > 1) {
        setViewerId(visible[(viewerIndex + 1) % visible.length].id);
      }
      if (event.key === 'ArrowLeft' && visible.length > 1) {
        setViewerId(visible[(viewerIndex - 1 + visible.length) % visible.length].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewer, viewerIndex, visible]);

  const importFiles = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;
    setImporting(true);
    try {
      for (let index = 0; index < files.length; index += 1) {
        const raw = await readFileAsDataUrl(files[index]);
        const stored = await toStoredImage(raw);
        addPhoto(stored, files[index].name.replace(/\.[^.]+$/, '') || 'Imported photo');
      }
      setSection('library');
    } finally {
      setImporting(false);
    }
  };

  const activeSection = SECTIONS.find((entry) => entry.id === section) || SECTIONS[0];

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Photos"
        right={
          <div className="flex items-center gap-1" data-nodrag>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Import photos"
              className="flex h-6 w-6 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            >
              <Upload size={13} />
            </button>
            <button
              type="button"
              onClick={() => setCamera(true)}
              aria-label="Take a photo"
              className="flex h-6 w-6 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            >
              <Camera size={13} />
            </button>
          </div>
        }
      />

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={importFiles}
      />

      <div className="flex min-h-0 flex-1">
        <aside className="tahoe-pane hidden w-[160px] shrink-0 flex-col gap-3 overflow-y-auto border-r border-[var(--mac-border)] p-2 mac-scroll sm:flex">
          <div>
            <div className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
              Photos
            </div>
            {SECTIONS.map((entry) => {
              const Icon = entry.icon;
              const count =
                entry.id === 'favorites'
                  ? photos.filter((photo) => photo.favorite).length
                  : entry.id === 'recents'
                    ? Math.min(photos.length, 8)
                    : photos.length;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSection(entry.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-[6px] px-1.5 py-[5px] text-left transition',
                    section === entry.id
                      ? 'bg-[var(--mac-select)]'
                      : 'hover:bg-[var(--mac-hover)]',
                  )}
                >
                  <Icon size={12} className="shrink-0 text-[rgb(var(--mac-text-2))]" />
                  <span className="truncate text-[12px] text-[rgb(var(--mac-text))]">
                    {entry.name}
                  </span>
                  <span className="ml-auto text-[10px] text-[rgb(var(--mac-text-3))]">{count}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCamera(true)}
            className="mt-auto flex items-center justify-center gap-1.5 rounded-[8px] bg-[var(--mac-accent)] px-2 py-[6px] text-[11px] font-medium text-white hover:brightness-105"
          >
            <Camera size={12} /> Take Photo
          </button>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between px-3 pb-1 pt-2">
            <div className="text-[13px] font-semibold text-[rgb(var(--mac-text))]">
              {activeSection.name}
            </div>
            <div className="text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {importing ? 'Importing…' : `${visible.length} photo${visible.length === 1 ? '' : 's'}`}
            </div>
          </div>

          {visible.length ? (
            <div className="grid min-h-0 flex-1 grid-cols-3 content-start gap-1 overflow-y-auto px-2 pb-2 mac-scroll sm:grid-cols-4 lg:grid-cols-5">
              {visible.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setViewerId(photo.id)}
                  className="group relative aspect-square overflow-hidden rounded-[7px] bg-black/5"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.05]"
                  />
                  {photo.favorite && (
                    <Heart
                      size={11}
                      className="absolute right-1 top-1 fill-white text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
                    />
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--mac-hover)]">
                <ImageIcon size={20} className="text-[rgb(var(--mac-text-3))]" />
              </div>
              <div className="text-[12px] font-medium text-[rgb(var(--mac-text))]">
                No photos here yet
              </div>
              <button
                type="button"
                onClick={() => setCamera(true)}
                className="rounded-[7px] bg-[var(--mac-accent)] px-2.5 py-[5px] text-[11px] font-medium text-white"
              >
                Take a Photo
              </button>
            </div>
          )}
        </div>
      </div>

      {viewer && (
        <div className="absolute inset-0 z-30 flex flex-col bg-black/90 mac-fade-in">
          <div className="flex shrink-0 items-center gap-2 px-3 py-2 text-white">
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium">{viewer.title}</div>
              <div className="text-[10px] text-white/50">
                {new Date(viewer.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => toggleFavorite(viewer.id)}
                aria-label="Favorite"
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
              >
                <Heart
                  size={14}
                  className={viewer.favorite ? 'fill-[#FF453A] text-[#FF453A]' : 'text-white'}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  deletePhoto(viewer.id);
                  setViewerId(null);
                }}
                aria-label="Delete photo"
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
              >
                <Trash2 size={14} />
              </button>
              <button
                type="button"
                onClick={() => setViewerId(null)}
                aria-label="Close"
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-10 pb-4">
            <img
              src={viewer.url}
              alt={viewer.title}
              className="max-h-full max-w-full rounded-[8px] object-contain shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            />
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setViewerId(visible[(viewerIndex - 1 + visible.length) % visible.length].id)}
                  aria-label="Previous photo"
                  className="absolute left-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewerId(visible[(viewerIndex + 1) % visible.length].id)}
                  aria-label="Next photo"
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {camera && (
        <CameraCapture
          onClose={() => setCamera(false)}
          onCapture={(dataUrl) => {
            addPhoto(dataUrl, 'Camera photo');
            setCamera(false);
            setSection('library');
          }}
        />
      )}
    </div>
  );
}
