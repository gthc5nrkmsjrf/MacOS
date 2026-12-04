import { useEffect } from 'react';
import { X } from 'lucide-react';
import FileGlyph, { dateLabel, kindLabel, sizeLabel } from './FileGlyph';
import { extOf } from '@/lib/fs';

const IMAGE_EXT = ['png', 'jpg', 'jpeg', 'heic', 'gif', 'webp'];

export default function QuickLook({ file, path, onClose }) {
  useEffect(() => {
    if (!file) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [file, onClose]);

  if (!file) return null;

  const isImage = IMAGE_EXT.includes(extOf(file.name));
  const isText = file.type === 'file' && !!file.content && !isImage;

  return (
    <div
      className="fixed inset-0 z-[880] flex items-center justify-center bg-black/30 p-6 backdrop-blur-[2px] mac-fade-in"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-full w-[560px] max-w-full flex-col overflow-hidden rounded-[12px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] text-[rgb(var(--mac-text))] shadow-[0_30px_80px_rgba(0,0,0,0.45)] mac-sheet-in">
        <div className="flex h-[34px] shrink-0 items-center gap-2 border-b border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#FF5F57] text-black/40 hover:text-black/70"
          >
            <X size={8} strokeWidth={3} />
          </button>
          <div className="flex-1 truncate text-center text-[12px] font-semibold">{file.name}</div>
          <span className="text-[10.5px] text-[rgb(var(--mac-text-3))]">{sizeLabel(file)}</span>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-[rgb(var(--mac-window))] p-5 mac-scroll">
          {file.type === 'dir' ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10">
              <FileGlyph node={file} size={96} />
              <div className="text-[13px] font-medium">{file.name}</div>
              <div className="text-[11.5px] text-[rgb(var(--mac-text-2))]">
                Folder · {file.children?.length || 0} items
              </div>
            </div>
          ) : isImage ? (
            <div className="flex flex-col items-center gap-3">
              <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg bg-gradient-to-br from-sky-200 via-indigo-300 to-rose-300">
                <span className="text-[13px] font-medium text-white/80">{file.name}</span>
              </div>
              <div className="text-[11.5px] text-[rgb(var(--mac-text-2))]">{kindLabel(file)}</div>
            </div>
          ) : isText ? (
            <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.6] text-[rgb(var(--mac-text))]">
              {file.content}
            </pre>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10">
              <FileGlyph node={file} size={84} />
              <div className="text-[12px] text-[rgb(var(--mac-text-2))]">No preview available</div>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3 py-1.5 text-[10.5px] text-[rgb(var(--mac-text-2))]">
          <span className="truncate">{path}</span>
          <span className="shrink-0">{dateLabel(file)}</span>
        </div>
      </div>
    </div>
  );
}
