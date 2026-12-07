import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import AppIcon from './AppIcon';
import FileGlyph from './FileGlyph';
import { APP_LIST, useApps } from '@/lib/apps';
import { collectFiles, HOME, prettyPath } from '@/lib/fs';
import useFs from '@/hooks/useFs';
import { cn } from '@/lib/utils';

export default function Spotlight({ open, onOpen, onOpenPath, onClose }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const { installed } = useApps();
  const tree = useFs();
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  const files = useMemo(() => (tree ? collectFiles(HOME) : []), [tree]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const available = APP_LIST.filter(
      (app) => app.id !== 'trash' && installed.includes(app.id),
    );
    if (!term) {
      return available.slice(0, 6).map((app) => ({ kind: 'app', id: app.id, name: app.name }));
    }
    const appHits = available
      .filter((app) => app.name.toLowerCase().includes(term))
      .map((app) => ({ kind: 'app', id: app.id, name: app.name }));
    const fileHits = files
      .filter((entry) => entry.node.name.toLowerCase().includes(term))
      .slice(0, 7)
      .map((entry) => ({ kind: 'file', path: entry.path, node: entry.node, name: entry.node.name }));
    return [...appHits, ...fileHits];
  }, [query, files, installed]);

  if (!open) return null;

  const launch = (result) => {
    if (!result) return;
    if (result.kind === 'app') onOpen(result.id);
    else onOpenPath?.(result.path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[600] flex items-start justify-center bg-black/5 pt-[14vh] mac-fade-in"
      onClick={onClose}
    >
      <div
        className="w-[min(620px,92vw)] overflow-hidden rounded-[14px] border border-white/25 bg-[rgb(var(--mac-panel))] shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl mac-menu-in"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex h-[52px] items-center gap-3 px-4">
          <Search size={19} className="shrink-0 text-[rgb(var(--mac-text-2))]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setCursor((current) => Math.min(current + 1, results.length - 1));
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault();
                setCursor((current) => Math.max(current - 1, 0));
              }
              if (event.key === 'Enter') launch(results[cursor]);
              if (event.key === 'Escape') onClose();
            }}
            placeholder="Spotlight Search"
            className="w-full bg-transparent text-[17px] text-[rgb(var(--mac-text))] outline-none placeholder:text-[rgb(var(--mac-text-3))]"
          />
        </div>

        {!!results.length && (
          <div className="border-t border-[var(--mac-border)] py-1">
            {results.map((result, index) => (
              <button
                key={`${result.kind}-${result.path || result.id}`}
                type="button"
                onMouseEnter={() => setCursor(index)}
                onClick={() => launch(result)}
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-1.5 text-left text-[13px]',
                  index === cursor
                    ? 'bg-[var(--mac-accent)] text-white'
                    : 'text-[rgb(var(--mac-text))]',
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {result.kind === 'app' ? (
                    <AppIcon app={result.id} />
                  ) : (
                    <FileGlyph node={result.node} size={17} />
                  )}
                </span>
                <span className="truncate">{result.name}</span>
                <span
                  className={cn(
                    'ml-auto shrink-0 truncate text-[11px]',
                    index === cursor ? 'text-white/70' : 'text-[rgb(var(--mac-text-3))]',
                  )}
                >
                  {result.kind === 'app' ? 'Application' : prettyPath(result.path)}
                </span>
              </button>
            ))}
          </div>
        )}

        {!results.length && (
          <div className="border-t border-[var(--mac-border)] px-4 py-3 text-[12.5px] text-[rgb(var(--mac-text-2))]">
            No results
          </div>
        )}
      </div>
    </div>
  );
}
