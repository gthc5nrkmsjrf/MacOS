import { useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import FileGlyph, { dateLabel } from '../FileGlyph';
import { TRASH_DIR, baseName, childrenAt, deleteNode, emptyTrash, joinPath, restoreNode } from '@/lib/fs';
import useFs from '@/hooks/useFs';
import ContextMenu from '../ContextMenu';

export default function TrashApp({ controls }) {
  const tree = useFs();
  const items = tree ? childrenAt(TRASH_DIR, tree) : [];
  const [menu, setMenu] = useState(null);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      >
        <div className="flex-1 text-center text-[13px] font-semibold">Trash</div>
        <button
          type="button"
          onClick={() => items.length && emptyTrash()}
          disabled={!items.length}
          className="h-[22px] rounded-[6px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2.5 text-[11.5px] font-medium hover:bg-[var(--mac-hover)] disabled:opacity-40"
        >
          Empty
        </button>
      </WindowHeader>

      {!items.length ? (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--mac-hover)]">
            <Trash2 size={24} className="text-[rgb(var(--mac-text-3))]" />
          </div>
          <p className="text-[13px] font-medium">Trash is empty</p>
          <p className="max-w-[280px] text-[11.5px] leading-relaxed text-[rgb(var(--mac-text-2))]">
            Items you move to the Trash stay here until you empty it.
          </p>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-auto mac-scroll">
          {items.map((item) => {
            const path = joinPath(TRASH_DIR, item.name);
            return (
              <div
                key={item.name}
                onContextMenu={(event) => {
                  event.preventDefault();
                  setMenu({
                    x: event.clientX,
                    y: event.clientY,
                    items: [
                      { label: 'Put Back', onSelect: () => restoreNode(path) },
                      { separator: true },
                      { label: 'Delete Immediately', danger: true, onSelect: () => deleteNode(path) },
                    ],
                  });
                }}
                className="group flex items-center gap-2 border-b border-[var(--mac-border)] px-3 py-[6px] text-[12px] hover:bg-[var(--mac-hover)]"
              >
                <FileGlyph node={item} size={16} />
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                <span className="hidden shrink-0 text-[10.5px] text-[rgb(var(--mac-text-3))] sm:block">
                  {dateLabel(item)}
                </span>
                <button
                  type="button"
                  onClick={() => restoreNode(path)}
                  className="flex shrink-0 items-center gap-1 rounded-[5px] border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 py-0.5 text-[10.5px] opacity-0 transition group-hover:opacity-100"
                >
                  <RotateCcw size={9} /> Put Back
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex h-[24px] shrink-0 items-center justify-between border-t border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3 text-[10.5px] text-[rgb(var(--mac-text-2))]">
        <span>{items.length} item{items.length === 1 ? '' : 's'}</span>
        <span>{items.length ? 'Items stay in the Trash until you empty it' : 'No items'}</span>
      </div>

      {menu && <ContextMenu x={menu.x} y={menu.y} items={menu.items} onClose={() => setMenu(null)} />}
    </div>
  );
}
