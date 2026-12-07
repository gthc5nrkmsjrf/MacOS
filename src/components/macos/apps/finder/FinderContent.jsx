import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import FileGlyph, { dateLabel, kindLabel, sizeLabel } from '../../FileGlyph';
import { childrenAt, joinPath, prettyPath } from '@/lib/fs';
import useFs from '@/hooks/useFs';
import { cn } from '@/lib/utils';

export default function FinderContent({
  entries,
  view,
  selected,
  path,
  query,
  onSelect,
  onOpen,
  onDropMove,
  onItemMenu,
  onBackgroundMenu,
  onDelete,
  onQuickLook,
}) {
  const [dropTarget, setDropTarget] = useState(null);
  const [sort, setSort] = useState({ key: 'name', dir: 1 });

  const sorted = useMemo(() => {
    if (view !== 'list') return entries;
    const factor = sort.dir;
    return entries.slice().sort((a, b) => {
      if (sort.key === 'kind') return kindLabel(a.node).localeCompare(kindLabel(b.node)) * factor;
      if (sort.key === 'date') return ((a.node.modified || 0) - (b.node.modified || 0)) * factor;
      if (sort.key === 'size')
        return ((a.node.content?.length || 0) - (b.node.content?.length || 0)) * factor;
      return a.name.localeCompare(b.name, undefined, { numeric: true }) * factor;
    });
  }, [entries, sort, view]);

  const dropProps = (destDir) => ({
    onDragOver: (event) => {
      event.preventDefault();
      setDropTarget(destDir);
    },
    onDragLeave: () => setDropTarget(null),
    onDrop: (event) => {
      event.preventDefault();
      event.stopPropagation();
      setDropTarget(null);
      const source = event.dataTransfer.getData('text/plain');
      if (source && destDir) onDropMove(source, destDir);
    },
  });

  const dragProps = (entry) => ({
    draggable: true,
    onDragStart: (event) => {
      event.dataTransfer.setData('text/plain', entry.path);
      event.dataTransfer.effectAllowed = 'move';
    },
  });

  const empty = (
    <div className="flex h-full items-center justify-center px-6 text-center text-[12.5px] text-[rgb(var(--mac-text-3))]">
      {query ? 'No items match your search.' : 'This folder is empty.'}
    </div>
  );

  const keyHandler = (event) => {
    if (!selected) return;
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      onDelete();
    }
    if (event.key === ' ') {
      event.preventDefault();
      onQuickLook();
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const entry = entries.find((item) => item.path === selected);
      if (entry) onOpen(entry);
    }
  };

  if (view === 'list') {
    return (
      <div
        tabIndex={-1}
        onKeyDown={keyHandler}
        onMouseDown={(event) => {
          if (!event.target.closest('input')) event.currentTarget.focus();
        }}
        className="h-full overflow-auto outline-none mac-scroll"
        {...dropProps(path === 'recents' ? null : path)}
      >
        {!sorted.length && empty}
        {!!sorted.length && (
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sticky top-0 z-10 bg-[rgb(var(--mac-chrome))] text-[10.5px] text-[rgb(var(--mac-text-2))]">
                {[
                  { key: 'name', label: 'Name', className: 'pl-3' },
                  { key: 'date', label: 'Date Modified', className: 'hidden sm:table-cell' },
                  { key: 'size', label: 'Size', className: 'hidden md:table-cell' },
                  { key: 'kind', label: 'Kind', className: 'hidden sm:table-cell pr-3' },
                ].map((column) => (
                  <th
                    key={column.key}
                    className={cn('cursor-default border-b border-[var(--mac-border)] px-2 py-1 font-normal', column.className)}
                    onClick={() =>
                      setSort((current) =>
                        current.key === column.key
                          ? { key: column.key, dir: -current.dir }
                          : { key: column.key, dir: 1 },
                      )
                    }
                  >
                    {column.label}
                    {sort.key === column.key && (sort.dir === 1 ? ' ↑' : ' ↓')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((entry) => {
                const isSelected = selected === entry.path;
                return (
                  <tr
                    key={entry.path}
                    {...dragProps(entry)}
                    {...(entry.node.type === 'dir' ? dropProps(entry.path) : {})}
                    onClick={() => onSelect(entry.path)}
                    onDoubleClick={() => onOpen(entry)}
                    onContextMenu={(event) => onItemMenu(event, entry)}
                    className={cn(
                      'cursor-default text-[12px]',
                      isSelected
                        ? 'bg-[var(--mac-accent)] text-white'
                        : 'hover:bg-[var(--mac-hover)]',
                      dropTarget === entry.path && 'ring-1 ring-inset ring-[var(--mac-accent)]',
                    )}
                  >
                    <td className="flex items-center gap-2 px-3 py-[5px]">
                      <FileGlyph node={entry.node} size={16} />
                      <span className="min-w-0">
                        <span className="block truncate">{entry.name}</span>
                        {entry.parent && (
                          <span className="block truncate text-[10px] opacity-60">
                            {prettyPath(entry.parent)}
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="hidden px-2 py-[5px] text-[11px] opacity-70 sm:table-cell">
                      {dateLabel(entry.node)}
                    </td>
                    <td className="hidden px-2 py-[5px] text-[11px] opacity-70 md:table-cell">
                      {sizeLabel(entry.node)}
                    </td>
                    <td className="hidden px-2 py-[5px] pr-3 text-[11px] opacity-70 sm:table-cell">
                      {kindLabel(entry.node)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    );
  }

  if (view === 'column') {
    return <ColumnView entries={entries} selected={selected} onSelect={onSelect} onOpen={onOpen} onItemMenu={onItemMenu} />;
  }

  return (
    <div
      tabIndex={-1}
      onKeyDown={keyHandler}
      onMouseDown={(event) => {
        if (!event.target.closest('input')) event.currentTarget.focus();
      }}
      onContextMenu={onBackgroundMenu}
      {...dropProps(path === 'recents' ? null : path)}
      className={cn(
        'h-full overflow-auto p-3 outline-none mac-scroll',
        dropTarget === path && 'ring-2 ring-inset ring-[var(--mac-accent)]',
      )}
    >
      {!entries.length && empty}
      {!!entries.length && (
        <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {entries.map((entry) => {
            const isSelected = selected === entry.path;
            return (
              <button
                key={entry.path}
                type="button"
                {...dragProps(entry)}
                {...(entry.node.type === 'dir' ? dropProps(entry.path) : {})}
                onClick={() => onSelect(entry.path)}
                onDoubleClick={() => onOpen(entry)}
                onContextMenu={(event) => onItemMenu(event, entry)}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-[6px] px-1 py-2 text-center transition',
                  isSelected
                    ? 'bg-[var(--mac-hover)] ring-1 ring-[var(--mac-accent)]'
                    : 'hover:bg-[var(--mac-hover)]',
                  dropTarget === entry.path && 'ring-2 ring-[var(--mac-accent)]',
                )}
              >
                <span className="flex h-[46px] items-end justify-center">
                  <FileGlyph node={entry.node} size={entry.node.type === 'dir' ? 46 : 38} />
                </span>
                <span
                  className={cn(
                    'line-clamp-2 w-full break-words rounded px-1 text-[11px] leading-tight',
                    isSelected
                      ? 'bg-[var(--mac-accent)] text-white'
                      : 'text-[rgb(var(--mac-text))]',
                  )}
                >
                  {entry.name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ColumnView({ entries, selected, onSelect, onOpen, onItemMenu }) {
  const tree = useFs();
  const selectedEntry = entries.find((entry) => entry.path === selected);
  const subEntries =
    selectedEntry?.node.type === 'dir'
      ? childrenAt(selectedEntry.path, tree).map((node) => ({
          name: node.name,
          node,
          path: joinPath(selectedEntry.path, node.name),
        }))
      : [];

  return (
    <div className="flex h-full">
      <div className="w-1/2 min-w-[160px] overflow-auto border-r border-[var(--mac-border)] py-1 mac-scroll">
        {entries.map((entry) => (
          <button
            key={entry.path}
            type="button"
            onClick={() => onSelect(entry.path)}
            onDoubleClick={() => onOpen(entry)}
            onContextMenu={(event) => onItemMenu(event, entry)}
            className={cn(
              'flex w-full items-center gap-2 px-2 py-[5px] text-left text-[12px]',
              selected === entry.path
                ? 'bg-[var(--mac-accent)] text-white'
                : 'hover:bg-[var(--mac-hover)]',
            )}
          >
            <FileGlyph node={entry.node} size={15} />
            <span className="truncate">{entry.name}</span>
            {entry.node.type === 'dir' && <ChevronRight size={11} className="ml-auto shrink-0 opacity-50" />}
          </button>
        ))}
      </div>
      <div className="w-1/2 min-w-[160px] overflow-auto py-1 mac-scroll">
        {subEntries.length ? (
          subEntries.map((entry) => (
            <button
              key={entry.path}
              type="button"
              onClick={() => onSelect(entry.path)}
              onDoubleClick={() => onOpen(entry)}
              onContextMenu={(event) => onItemMenu(event, entry)}
              className={cn(
                'flex w-full items-center gap-2 px-2 py-[5px] text-left text-[12px]',
                selected === entry.path
                  ? 'bg-[var(--mac-accent)] text-white'
                  : 'hover:bg-[var(--mac-hover)]',
              )}
            >
              <FileGlyph node={entry.node} size={15} />
              <span className="truncate">{entry.name}</span>
            </button>
          ))
        ) : (
          <div className="px-3 py-2 text-[11.5px] text-[rgb(var(--mac-text-3))]">
            {selectedEntry?.node.type === 'file' ? selectedEntry.name : 'No selection'}
          </div>
        )}
      </div>
    </div>
  );
}
