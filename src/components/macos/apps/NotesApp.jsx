import { useEffect, useMemo, useState } from 'react';
import { Pencil, Trash2, Search } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import { cn } from '@/lib/utils';

const KEY = 'macos.notes';
const DATE = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const DEFAULT_NOTES = [
  {
    id: 'n1',
    text: `Sequoia

Things to try on this desktop:
• Drag windows by their title bar
• Press Command + Space for Spotlight
• Open Safari and visit the Start Page
• Pick a different wallpaper in System Settings`,
  },
  {
    id: 'n2',
    text: `Shopping

• Coffee beans
• Olive oil
• Potatoes and eggs for tortilla
• A new mug for the desk`,
  },
];

function loadNotes() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_NOTES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_NOTES;
  } catch {
    return DEFAULT_NOTES;
  }
}

const titleOf = (note) => note.text.split('\n')[0].trim() || 'New Note';

export default function NotesApp({ controls }) {
  const initial = useMemo(loadNotes, []);
  const [notes, setNotes] = useState(initial);
  const [activeId, setActiveId] = useState(initial[0]?.id);
  const [query, setQuery] = useState('');

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(notes));
  }, [notes]);

  const active = notes.find((note) => note.id === activeId) || notes[0];
  const visible = notes.filter((note) =>
    note.text.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const updateActive = (text) =>
    setNotes((current) => current.map((note) => (note.id === active.id ? { ...note, text } : note)));

  const createNote = () => {
    const note = { id: `n${Date.now()}`, text: 'New Note\n' };
    setNotes((current) => [note, ...current]);
    setActiveId(note.id);
  };

  const deleteActive = () => {
    const remaining = notes.filter((note) => note.id !== active.id);
    setNotes(remaining.length ? remaining : [{ id: `n${Date.now()}`, text: 'New Note\n' }]);
    setActiveId(remaining[0]?.id);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        right={
          <div className="flex items-center gap-1" data-nodrag>
            <button
              type="button"
              onClick={createNote}
              aria-label="New note"
              className="flex h-6 w-6 items-center justify-center rounded text-neutral-600 hover:bg-black/10"
            >
              <Pencil size={13} />
            </button>
            <button
              type="button"
              onClick={deleteActive}
              aria-label="Delete note"
              className="flex h-6 w-6 items-center justify-center rounded text-neutral-600 hover:bg-black/10"
            >
              <Trash2 size={13} />
            </button>
          </div>
        }
      >
        <div className="flex h-6 flex-1 items-center gap-1.5 rounded-md bg-white/80 px-2 ring-1 ring-black/10" data-nodrag>
          <Search size={11} className="text-neutral-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes"
            className="w-full bg-transparent text-[11.5px] text-neutral-700 outline-none placeholder:text-neutral-400"
          />
        </div>
      </WindowHeader>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[200px] shrink-0 overflow-y-auto border-r border-black/10 bg-[#f0eeea]/80 py-2 mac-scroll sm:block">
          {visible.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveId(note.id)}
              className={cn(
                'mb-0.5 block w-full px-3 py-2 text-left transition',
                note.id === active?.id ? 'bg-[#FFE9A8]' : 'hover:bg-black/5',
              )}
            >
              <div className="truncate text-[12.5px] font-semibold text-neutral-800">
                {titleOf(note)}
              </div>
              <div className="mt-0.5 truncate text-[11px] text-neutral-500">
                {DATE} · {note.text.split('\n').slice(1).join(' ').trim() || 'No additional text'}
              </div>
            </button>
          ))}
          {!visible.length && (
            <div className="px-3 py-2 text-[11.5px] text-neutral-400">No notes found.</div>
          )}
        </aside>

        <div className="min-w-0 flex-1 overflow-hidden bg-white">
          {active ? (
            <textarea
              value={active.text}
              onChange={(e) => updateActive(e.target.value)}
              spellCheck={false}
              className="h-full w-full resize-none bg-transparent px-5 py-4 text-[13.5px] leading-relaxed text-neutral-800 outline-none mac-scroll"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
