import { useEffect, useMemo, useState } from 'react';
import {
  baseName,
  childrenAt,
  collectFiles,
  createFile,
  createFolder,
  duplicateNode,
  HOME,
  joinPath,
  moveNode,
  parentPath,
  renameNode,
  trashNode,
} from '@/lib/fs';
import useFs from '@/hooks/useFs';
import PromptDialog from '../PromptDialog';
import ContextMenu from '../ContextMenu';
import { registerNewFolderHandler } from '@/lib/macBus';
import FinderSidebar from './finder/FinderSidebar';
import FinderToolbar from './finder/FinderToolbar';
import FinderContent from './finder/FinderContent';

const ALIASES = {
  Recents: 'recents',
  Home: HOME,
  Computer: '/',
  Applications: '/Applications',
  Desktop: `${HOME}/Desktop`,
  Documents: `${HOME}/Documents`,
  Downloads: `${HOME}/Downloads`,
  Movies: `${HOME}/Movies`,
  Music: `${HOME}/Music`,
  Pictures: `${HOME}/Pictures`,
  Public: `${HOME}/Public`,
};

function toPath(value) {
  if (!value) return 'recents';
  if (ALIASES[value]) return ALIASES[value];
  return value;
}

export default function FinderApp({
  windowId,
  controls,
  setTitle,
  startFolder,
  onOpenApp,
  onQuickLook,
}) {
  const tree = useFs();
  const initial = toPath(startFolder);
  const [history, setHistory] = useState([initial]);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState('icon');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState(null);
  const [renaming, setRenaming] = useState(null);

  const path = history[index];

  useEffect(() => {
    setTitle?.(path === 'recents' ? 'Recents' : baseName(path));
  }, [path, setTitle]);

  const navigate = (next) => {
    if (next === path) return;
    setHistory((current) => [...current.slice(0, index + 1), next]);
    setIndex((current) => current + 1);
    setSelected(null);
    setQuery('');
  };

  const entries = useMemo(() => {
    if (path === 'recents') {
      return collectFiles(HOME)
        .sort((a, b) => (b.node.modified || 0) - (a.node.modified || 0))
        .slice(0, 40)
        .map((entry) => ({
          name: entry.node.name,
          node: entry.node,
          path: entry.path,
          parent: parentPath(entry.path),
        }));
    }
    return childrenAt(path)
      .filter((node) => !node.name.startsWith('.'))
      .map((node) => ({
        name: node.name,
        node,
        path: joinPath(path, node.name),
      }));
  }, [path, tree]);

  const visible = entries.filter((entry) =>
    entry.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const selectedEntry = entries.find((entry) => entry.path === selected) || null;

  const openEntry = (entry) => {
    if (entry.node.type === 'dir') navigate(entry.path);
    else if (entry.node.app) onOpenApp?.(entry.node.app);
    else onQuickLook?.(entry.path, entry.node);
  };

  const newFolder = () => {
    const target = path === 'recents' ? HOME : path;
    const created = createFolder(target, 'untitled folder');
    if (created) {
      setSelected(created);
      setRenaming({ path: created, name: baseName(created) });
    }
  };

  useEffect(() => {
    if (!windowId) return undefined;
    return registerNewFolderHandler(windowId, newFolder);
  }, [windowId, path]);

  const moveTo = (sourcePath, destDir) => {
    if (!sourcePath || !destDir) return;
    moveNode(sourcePath, destDir);
    setSelected(null);
  };

  const itemMenu = (entry) => [
    { label: 'Open', onSelect: () => openEntry(entry) },
    {
      label: 'Quick Look',
      onSelect: () => {
        if (entry.node.type === 'file') onQuickLook?.(entry.path, entry.node);
        else openEntry(entry);
      },
    },
    { separator: true },
    { label: 'Rename…', onSelect: () => setRenaming({ path: entry.path, name: entry.name }) },
    {
      label: 'Duplicate',
      onSelect: () => {
        const copy = duplicateNode(entry.path);
        if (copy) setSelected(copy);
      },
    },
    { separator: true },
    {
      label: 'Move to Trash',
      danger: true,
      onSelect: () => {
        trashNode(entry.path);
        setSelected(null);
      },
    },
  ];

  const backgroundMenu = [
    { label: 'New Folder', onSelect: newFolder },
    {
      label: 'New Text File',
      onSelect: () => {
        const created = createFile(
          path === 'recents' ? HOME : path,
          'untitled.txt',
          '',
          'Plain Text',
        );
        if (created) setSelected(created);
      },
    },
    { separator: true },
    { label: 'Show as Icons', onSelect: () => setView('icon') },
    { label: 'Show as List', onSelect: () => setView('list') },
    { label: 'Show as Columns', onSelect: () => setView('column') },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))]">
      <FinderToolbar
        controls={controls}
        title={path === 'recents' ? 'Recents' : baseName(path)}
        view={view}
        setView={setView}
        query={query}
        setQuery={setQuery}
        canBack={index > 0}
        canForward={index < history.length - 1}
        onBack={() => {
          setIndex((current) => Math.max(0, current - 1));
          setSelected(null);
        }}
        onForward={() => {
          setIndex((current) => Math.min(history.length - 1, current + 1));
          setSelected(null);
        }}
        onNewFolder={newFolder}
      />

      <div className="flex min-h-0 flex-1">
        <FinderSidebar
          current={path}
          onNavigate={navigate}
          onDropPath={(source, dest) => moveTo(source, dest)}
        />

        <div
          className="relative min-w-0 flex-1 overflow-hidden"
          onContextMenu={(event) => {
            if (event.target !== event.currentTarget) return;
            event.preventDefault();
            setMenu({ x: event.clientX, y: event.clientY, items: backgroundMenu });
          }}
        >
          <FinderContent
            entries={visible}
            view={view}
            selected={selected}
            path={path}
            query={query}
            onSelect={setSelected}
            onOpen={openEntry}
            onDropMove={moveTo}
            onItemMenu={(event, entry) => {
              event.preventDefault();
              event.stopPropagation();
              setSelected(entry.path);
              setMenu({ x: event.clientX, y: event.clientY, items: itemMenu(entry) });
            }}
            onBackgroundMenu={(event) => {
              event.preventDefault();
              setMenu({ x: event.clientX, y: event.clientY, items: backgroundMenu });
            }}
            onDelete={() => selectedEntry && trashNode(selectedEntry.path)}
            onQuickLook={() =>
              selectedEntry &&
              (selectedEntry.node.type === 'file'
                ? onQuickLook?.(selectedEntry.path, selectedEntry.node)
                : openEntry(selectedEntry))
            }
          />
        </div>
      </div>

      <div className="flex h-[24px] shrink-0 items-center gap-2 border-t border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3 text-[10.5px] text-[rgb(var(--mac-text-2))]">
        <div className="flex min-w-0 items-center gap-0.5 overflow-hidden">
          {path === 'recents' ? (
            <span>Recents</span>
          ) : (
            path
              .split('/')
              .filter(Boolean)
              .reduce(
                (acc, part) => {
                  const last = acc[acc.length - 1];
                  const nextPath = `${last.path === '/' ? '' : last.path}/${part}`;
                  return [...acc, { label: part, path: nextPath }];
                },
                [{ label: 'Macintosh HD', path: '/' }],
              )
              .map((segment, segmentIndex, all) => (
                <span key={segment.path} className="flex min-w-0 items-center gap-0.5">
                  {segmentIndex > 0 && <span className="text-[rgb(var(--mac-text-3))]">›</span>}
                  <button
                    type="button"
                    onClick={() => navigate(segment.path)}
                    className="max-w-[120px] truncate rounded px-1 py-0.5 hover:bg-[var(--mac-hover)]"
                  >
                    {segment.label}
                  </button>
                </span>
              ))
          )}
        </div>
        <span className="ml-auto shrink-0">
          {visible.length} item{visible.length === 1 ? '' : 's'}, 182.4 GB available
        </span>
      </div>

      {menu && <ContextMenu x={menu.x} y={menu.y} items={menu.items} onClose={() => setMenu(null)} />}

      {renaming && (
        <PromptDialog
          title="Rename"
          message={renaming.name}
          initialValue={renaming.name}
          onCancel={() => setRenaming(null)}
          onConfirm={(value) => {
            renameNode(renaming.path, value);
            setRenaming(null);
          }}
        />
      )}
    </div>
  );
}
