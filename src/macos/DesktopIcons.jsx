import { useMemo, useRef, useState } from 'react';
import {
  HOME,
  createFile,
  createFolder,
  duplicateNode,
  moveNode,
  renameNode,
  trashNode,
} from '@/lib/fs';
import useFs from '@/hooks/useFs';
import FileGlyph from './FileGlyph';
import ContextMenu from './ContextMenu';
import PromptDialog from './PromptDialog';
import { cn } from '@/lib/utils';

const POS_KEY = 'macos.desktop.pos.v3';
const DESKTOP = `${HOME}/Desktop`;

function loadPositions() {
  try {
    return JSON.parse(localStorage.getItem(POS_KEY) || '{}');
  } catch {
    return {};
  }
}

function savePositions(positions) {
  try {
    localStorage.setItem(POS_KEY, JSON.stringify(positions));
  } catch {
    /* ignore */
  }
}

function defaultPosition(index) {
  const width = typeof window === 'undefined' ? 1200 : window.innerWidth;
  const height = typeof window === 'undefined' ? 800 : window.innerHeight;
  const perColumn = Math.max(3, Math.floor((height - 170) / 94));
  const column = Math.floor(index / perColumn);
  const row = index % perColumn;
  return { x: Math.max(12, width - 106 - column * 96), y: 42 + row * 94 };
}

export default function DesktopIcons({
  onOpenPath,
  onOpenApp,
  onQuickLook,
  onChangeWallpaper,
  onDesktopFocus,
}) {
  const tree = useFs();
  const items = useMemo(() => {
    let node = tree;
    ['Users', 'sequoia', 'Desktop'].forEach((part) => {
      node = node?.children?.find((child) => child.name === part);
    });
    return (node?.children || [])
      .filter((child) => !child.name.startsWith('.'))
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
  }, [tree]);

  const [positions, setPositions] = useState(loadPositions);
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(null);
  const [renaming, setRenaming] = useState(null);
  const dragged = useRef(false);

  const positionFor = (item, index) => positions[item.name] || defaultPosition(index);
  const pathFor = (item) => `${DESKTOP}/${item.name}`;

  const open = (item) => {
    if (item.type === 'dir') onOpenPath?.(pathFor(item));
    else if (item.app) onOpenApp?.(item.app);
    else onQuickLook?.(pathFor(item), item);
  };

  const startDrag = (event, item, index) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    setSelected(item.name);
    const startX = event.clientX;
    const startY = event.clientY;
    const origin = positionFor(item, index);
    let moved = false;
    dragged.current = false;

    const move = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      moved = true;
      setPositions((current) => ({
        ...current,
        [item.name]: {
          x: Math.max(6, origin.x + dx),
          y: Math.max(34, origin.y + dy),
        },
      }));
    };

    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (moved) {
        dragged.current = true;
        setPositions((current) => {
          const raw = current[item.name] || origin;
          const next = {
            ...current,
            [item.name]: { x: Math.round(raw.x / 8) * 8, y: Math.round(raw.y / 8) * 8 },
          };
          savePositions(next);
          return next;
        });
      }
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const desktopMenu = [
    {
      label: 'New Folder',
      onSelect: () => {
        const created = createFolder(DESKTOP, 'untitled folder');
        if (created) setSelected(created.slice(created.lastIndexOf('/') + 1));
      },
    },
    {
      label: 'New Text File',
      onSelect: () => {
        const created = createFile(DESKTOP, 'untitled.txt', '', 'Plain Text');
        if (created) setSelected(created.slice(created.lastIndexOf('/') + 1));
      },
    },
    { separator: true },
    { label: 'Change Wallpaper…', onSelect: () => onChangeWallpaper?.() },
    { label: 'Open in Finder', onSelect: () => onOpenPath?.(DESKTOP) },
  ];

  const itemMenu = (item) => [
    { label: 'Open', onSelect: () => open(item) },
    { separator: true },
    { label: 'Rename…', onSelect: () => setRenaming(item) },
    {
      label: 'Duplicate',
      onSelect: () => {
        duplicateNode(pathFor(item));
        setSelected(null);
      },
    },
    { separator: true },
    {
      label: 'Move to Trash',
      danger: true,
      onSelect: () => {
        trashNode(pathFor(item));
        setSelected(null);
        setPositions((current) => {
          const next = { ...current };
          delete next[item.name];
          savePositions(next);
          return next;
        });
      },
    },
  ];

  return (
    <div
      className="absolute inset-0 z-[5]"
      onMouseDown={(event) => {
        onDesktopFocus?.();
        if (event.target === event.currentTarget) setSelected(null);
      }}
      onContextMenu={(event) => {
        event.preventDefault();
        setMenu({ x: event.clientX, y: event.clientY, items: desktopMenu });
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const source = event.dataTransfer.getData('text/plain');
        if (source) moveNode(source, DESKTOP);
      }}
    >
      {items.map((item, index) => {
        const pos = positionFor(item, index);
        return (
          <div
            key={item.name}
            style={{ left: pos.x, top: pos.y }}
            className="absolute w-[86px]"
            onPointerDown={(event) => startDrag(event, item, index)}
            onClick={() => setSelected(item.name)}
            onDoubleClick={() => open(item)}
            onContextMenu={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setSelected(item.name);
              setMenu({ x: event.clientX, y: event.clientY, items: itemMenu(item) });
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  'flex h-[52px] w-[52px] items-center justify-center rounded-[6px] transition-colors',
                  selected === item.name && 'bg-white/25 ring-1 ring-white/40',
                )}
              >
                <span className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
                  <FileGlyph node={item} size={item.type === 'dir' ? 50 : 42} />
                </span>
              </span>
              <span
                className={cn(
                  'mac-desktop-icon-label line-clamp-2 max-w-[86px] rounded-[4px] px-1 text-center text-[11.5px] font-medium leading-[1.25] text-white',
                  selected === item.name && 'bg-[var(--mac-accent)]',
                )}
              >
                {item.name}
              </span>
            </div>
          </div>
        );
      })}

      {menu && <ContextMenu x={menu.x} y={menu.y} items={menu.items} onClose={() => setMenu(null)} />}

      {renaming && (
        <PromptDialog
          title="Rename"
          message={renaming.name}
          initialValue={renaming.name}
          onCancel={() => setRenaming(null)}
          onConfirm={(value) => {
            renameNode(pathFor(renaming), value);
            setRenaming(null);
          }}
        />
      )}
    </div>
  );
}
