import { useState } from 'react';
import { Plus, Zap } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import ShortcutTile from './shortcuts/ShortcutTile';
import ShortcutDetail from './shortcuts/ShortcutDetail';
import ShortcutEditor from './shortcuts/ShortcutEditor';
import {
  COLORS,
  addShortcut,
  deleteShortcut,
  runShortcut,
  useShortcuts,
} from '@/lib/shortcutsStore';

export default function ShortcutsApp({ controls, onOpenApp }) {
  const shortcuts = useShortcuts();
  const [selectedId, setSelectedId] = useState(shortcuts[0]?.id || null);
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [draft, setDraft] = useState(null);

  const selected = shortcuts.find((item) => item.id === selectedId) || shortcuts[0] || null;

  const run = (shortcut) => {
    if (!shortcut || running) return;
    setRunning(true);
    setLog([]);
    const entries = runShortcut(shortcut, { openApp: onOpenApp });
    setLog(entries);
    window.setTimeout(() => setRunning(false), 700);
  };

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Shortcuts"
        right={
          <button
            type="button"
            onClick={() =>
              setDraft({
                name: 'New Shortcut',
                color: COLORS[0],
                glyph: 'bolt',
                actions: [{ type: 'open-app', value: 'safari' }],
              })
            }
            className="flex h-6 w-6 items-center justify-center rounded-md text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            aria-label="New shortcut"
          >
            <Plus size={14} />
          </button>
        }
      />

      <div className="flex min-h-0 flex-1">
        <div className="hidden w-[172px] shrink-0 flex-col gap-0.5 border-r border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))]/50 p-2 sm:flex">
          <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
            Shortcuts
          </p>
          <div className="flex items-center gap-2 rounded-md bg-[var(--mac-select)] px-2 py-[6px] text-[12px] font-medium text-[rgb(var(--mac-text))]">
            <Zap size={12} className="text-[var(--mac-accent)]" />
            All Shortcuts
            <span className="ml-auto text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {shortcuts.length}
            </span>
          </div>
          {shortcuts.map((shortcut) => (
            <button
              key={shortcut.id}
              type="button"
              onClick={() => setSelectedId(shortcut.id)}
              className="truncate rounded-md px-2 py-[5px] text-left text-[11.5px] text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
            >
              {shortcut.name}
            </button>
          ))}
        </div>

        <div className="mac-scroll min-h-0 flex-1 overflow-y-auto p-4">
          <h2 className="mb-2 text-[15px] font-semibold text-[rgb(var(--mac-text))]">
            All Shortcuts
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {shortcuts.map((shortcut) => (
              <ShortcutTile
                key={shortcut.id}
                shortcut={shortcut}
                active={selected?.id === shortcut.id}
                onSelect={() => setSelectedId(shortcut.id)}
                onRun={() => run(shortcut)}
              />
            ))}
          </div>

          {!shortcuts.length && (
            <div className="flex flex-col items-center gap-1 py-16 text-center">
              <p className="text-[14px] font-medium text-[rgb(var(--mac-text))]">No Shortcuts</p>
              <p className="text-[12px] text-[rgb(var(--mac-text-3))]">
                Create one with the plus button.
              </p>
            </div>
          )}
        </div>

        {selected && (
          <ShortcutDetail
            shortcut={selected}
            log={log}
            running={running}
            onRun={() => run(selected)}
            onDelete={() => {
              deleteShortcut(selected.id);
              setSelectedId(null);
              setLog([]);
            }}
          />
        )}
      </div>

      {draft && (
        <ShortcutEditor
          draft={draft}
          onChange={setDraft}
          onCancel={() => setDraft(null)}
          onSave={() => {
            const created = addShortcut(draft);
            setSelectedId(created.id);
            setDraft(null);
          }}
        />
      )}
    </div>
  );
}
