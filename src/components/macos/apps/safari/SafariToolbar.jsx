import {
  ChevronLeft,
  ChevronRight,
  Lock,
  PanelLeft,
  Plus,
  RotateCw,
  Share,
} from 'lucide-react';
import TrafficLights from '../../TrafficLights';
import { cn } from '@/lib/utils';

export default function SafariToolbar({
  controls,
  display,
  draft,
  setDraft,
  editing,
  setEditing,
  submit,
  onBack,
  onForward,
  canBack,
  canForward,
  onReload,
  onShare,
  onToggleSidebar,
  sidebarOpen,
  onNewTab,
  suggestions,
  onPickSuggestion,
  secure,
}) {
  return (
    <div
      data-drag-handle
      className="flex h-[46px] shrink-0 select-none items-center gap-2 border-b border-[var(--mac-border)] bg-[rgb(var(--mac-chrome))] px-3 backdrop-blur-xl"
    >
      <TrafficLights
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      />

      <div className="ml-1.5 flex items-center gap-0.5" data-nodrag>
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Show sidebar"
          className={cn(
            'hidden h-7 w-7 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] sm:flex',
            sidebarOpen && 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text))]',
          )}
        >
          <PanelLeft size={14.5} />
        </button>
        <button
          type="button"
          onClick={onBack}
          disabled={!canBack}
          aria-label="Back"
          className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft size={17} />
        </button>
        <button
          type="button"
          onClick={onForward}
          disabled={!canForward}
          aria-label="Forward"
          className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[520px]" data-nodrag>
        <div
          className={cn(
            'flex h-[26px] items-center gap-1.5 rounded-[7px] px-2 transition',
            editing
              ? 'bg-[rgb(var(--mac-field))] ring-2 ring-[var(--mac-accent)]'
              : 'bg-[var(--mac-hover)] hover:bg-[var(--mac-select)]',
          )}
        >
          {!editing && secure && <Lock size={9.5} className="shrink-0 text-[rgb(var(--mac-text-2))]" />}
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onFocus={(event) => {
              setEditing(true);
              event.target.select();
            }}
            onBlur={() => window.setTimeout(() => setEditing(false), 140)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                submit();
                event.currentTarget.blur();
              }
              if (event.key === 'Escape') {
                setDraft(display);
                event.currentTarget.blur();
              }
            }}
            placeholder="Search or enter website name"
            aria-label="Address and search"
            className="w-full min-w-0 bg-transparent text-center text-[12px] text-[rgb(var(--mac-text))] outline-none placeholder:text-[rgb(var(--mac-text-3))] focus:text-left"
          />
          {!editing && (
            <button
              type="button"
              onClick={onReload}
              aria-label="Reload page"
              className="shrink-0 text-[rgb(var(--mac-text-3))] transition hover:text-[rgb(var(--mac-text))]"
            >
              <RotateCw size={10.5} />
            </button>
          )}
        </div>

        {suggestions.length > 0 && (
          <div className="absolute inset-x-0 top-[30px] z-30 overflow-hidden rounded-[8px] border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] shadow-[0_18px_45px_rgba(0,0,0,0.3)] backdrop-blur-2xl mac-menu-in">
            {suggestions.map((site) => (
              <button
                key={site.key}
                type="button"
                onMouseDown={(event) => {
                  event.preventDefault();
                  onPickSuggestion(site);
                }}
                className="flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-[12px] hover:bg-[var(--mac-accent)] hover:text-white"
              >
                <span>{site.short}</span>
                <span className="text-[11px] opacity-60">{site.domain}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-0.5" data-nodrag>
        <button
          type="button"
          onClick={onShare}
          aria-label="Share"
          className="hidden h-7 w-7 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)] sm:flex"
        >
          <Share size={14} />
        </button>
        <button
          type="button"
          onClick={onNewTab}
          aria-label="New tab"
          className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[rgb(var(--mac-text-2))] transition hover:bg-[var(--mac-hover)]"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
