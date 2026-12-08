import { Plus, X } from 'lucide-react';
import ShortcutGlyph from './ShortcutGlyph';
import {
  ACTION_TYPES,
  APP_CHOICES,
  COLORS,
  GLYPHS,
  INSTALL_CHOICES,
  WALLPAPER_CHOICES,
} from '@/lib/shortcutsStore';
import { cn } from '@/lib/utils';

const FIELD =
  'rounded-md border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 py-1 text-[11.5px] text-[rgb(var(--mac-text))] outline-none';

function choicesFor(type) {
  if (type === 'open-app') return APP_CHOICES;
  if (type === 'set-wallpaper') return WALLPAPER_CHOICES;
  if (type === 'install-app') return INSTALL_CHOICES;
  return null;
}

export default function ShortcutEditor({ draft, onChange, onCancel, onSave }) {
  const patch = (value) => onChange({ ...draft, ...value });

  const patchAction = (index, value) =>
    patch({
      actions: draft.actions.map((action, position) =>
        position === index ? { ...action, ...value } : action,
      ),
    });

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 p-4 mac-fade-in">
      <div className="mac-scroll flex max-h-full w-[400px] flex-col gap-3 overflow-y-auto rounded-2xl border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-[rgb(var(--mac-text))]">New Shortcut</h3>
          <button type="button" onClick={onCancel} aria-label="Close">
            <X size={14} className="text-[rgb(var(--mac-text-3))]" />
          </button>
        </div>

        <input
          value={draft.name}
          onChange={(event) => patch({ name: event.target.value })}
          placeholder="Shortcut name"
          className={FIELD}
        />

        <div className="flex items-center gap-1.5">
          {GLYPHS.map((glyph) => (
            <button
              key={glyph}
              type="button"
              onClick={() => patch({ glyph })}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-md',
                draft.glyph === glyph
                  ? 'bg-[var(--mac-accent)] text-white'
                  : 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text-2))]',
              )}
              aria-label={glyph}
            >
              <ShortcutGlyph glyph={glyph} className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => patch({ color })}
              className={cn(
                'h-6 w-6 rounded-full transition',
                draft.color === color ? 'ring-2 ring-[var(--mac-accent)] ring-offset-1' : '',
              )}
              style={{ background: color }}
              aria-label={color}
            />
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--mac-text-3))]">
            Actions
          </p>
          {draft.actions.map((action, index) => {
            const choices = choicesFor(action.type);
            return (
              <div key={index} className="flex items-center gap-1.5">
                <select
                  value={action.type}
                  onChange={(event) => patchAction(index, { type: event.target.value, value: '' })}
                  className={cn(FIELD, 'w-[124px] shrink-0')}
                >
                  {ACTION_TYPES.map((type) => (
                    <option key={type.type} value={type.type}>
                      {type.label}
                    </option>
                  ))}
                </select>

                {choices ? (
                  <select
                    value={action.value || choices[0].id}
                    onChange={(event) => patchAction(index, { value: event.target.value })}
                    className={cn(FIELD, 'min-w-0 flex-1')}
                  >
                    {choices.map((choice) => (
                      <option key={choice.id} value={choice.id}>
                        {choice.name}
                      </option>
                    ))}
                  </select>
                ) : action.type === 'toggle-appearance' ? (
                  <span className="flex-1 text-[10.5px] text-[rgb(var(--mac-text-3))]">
                    Flips light and dark
                  </span>
                ) : (
                  <input
                    value={action.value || ''}
                    onChange={(event) => patchAction(index, { value: event.target.value })}
                    placeholder="Title"
                    className={cn(FIELD, 'min-w-0 flex-1')}
                  />
                )}

                <button
                  type="button"
                  onClick={() => patch({ actions: draft.actions.filter((_, i) => i !== index) })}
                  className="shrink-0 text-[rgb(var(--mac-text-3))] hover:text-[#FF453A]"
                  aria-label="Remove action"
                >
                  <X size={13} />
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              patch({ actions: [...draft.actions, { type: 'open-app', value: 'safari' }] })
            }
            className="flex items-center gap-1 self-start rounded-md px-1.5 py-1 text-[11px] font-medium text-[var(--mac-accent)] hover:bg-[var(--mac-hover)]"
          >
            <Plus size={11} />
            Add Action
          </button>
        </div>

        <div className="mt-1 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-2.5 py-1.5 text-[11.5px] font-medium text-[rgb(var(--mac-text-2))] hover:bg-[var(--mac-hover)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={!draft.name.trim() || !draft.actions.length}
            className="rounded-md bg-[var(--mac-accent)] px-3 py-1.5 text-[11.5px] font-semibold text-white disabled:opacity-50"
          >
            Add Shortcut
          </button>
        </div>
      </div>
    </div>
  );
}
