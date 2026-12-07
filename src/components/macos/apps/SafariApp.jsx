import { useEffect, useMemo, useState } from 'react';
import BrowserView from './safari/BrowserView';
import SafariToolbar from './safari/SafariToolbar';
import SafariTabBar from './safari/SafariTabBar';
import SafariSidebar from './safari/SafariSidebar';
import { SITES, entryToDisplay, resolveInput, titleForEntry } from '@/lib/safariSites';

let tabSeq = 0;

function createTab(entry = { type: 'start' }) {
  return { id: `tab-${++tabSeq}`, history: [entry], index: 0 };
}

export default function SafariApp({ windowId, setTitle, controls }) {
  const firstTab = useMemo(() => createTab(), []);
  const [tabs, setTabs] = useState([firstTab]);
  const [activeId, setActiveId] = useState(firstTab.id);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = tabs.find((tab) => tab.id === activeId) || tabs[0];
  const entry = active.history[active.index] || { type: 'start' };
  const display = entryToDisplay(entry);

  useEffect(() => {
    setTitle(windowId, titleForEntry(entry));
  }, [entry, windowId, setTitle]);

  useEffect(() => {
    if (!editing) setDraft(display);
  }, [display, editing]);

  const patchTab = (id, updater) =>
    setTabs((current) => current.map((tab) => (tab.id === id ? updater(tab) : tab)));

  const go = (next) =>
    patchTab(active.id, (tab) => ({
      ...tab,
      history: [...tab.history.slice(0, tab.index + 1), next],
      index: tab.index + 1,
    }));

  const back = () =>
    patchTab(active.id, (tab) => ({ ...tab, index: Math.max(0, tab.index - 1) }));

  const forward = () =>
    patchTab(active.id, (tab) => ({
      ...tab,
      index: Math.min(tab.history.length - 1, tab.index + 1),
    }));

  const newTab = (next) => {
    const tab = createTab(next);
    setTabs((current) => [...current, tab]);
    setActiveId(tab.id);
  };

  const closeTab = (id) => {
    const remaining = tabs.filter((tab) => tab.id !== id);
    if (!remaining.length) {
      const tab = createTab();
      setTabs([tab]);
      setActiveId(tab.id);
      return;
    }
    setTabs(remaining);
    if (id === activeId) setActiveId(remaining[remaining.length - 1].id);
  };

  const submit = () => {
    const result = resolveInput(draft);
    if (result.type === 'search') {
      window.open(`https://duckduckgo.com/?q=${encodeURIComponent(result.q)}`, '_blank', 'noopener');
    } else {
      go(result);
    }
    setEditing(false);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(display || 'https://www.apple.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const suggestions =
    editing && draft.trim()
      ? SITES.filter((site) =>
          `${site.short} ${site.domain}`.toLowerCase().includes(draft.trim().toLowerCase()),
        ).slice(0, 5)
      : [];

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))] text-[rgb(var(--mac-text))]">
      <SafariToolbar
        controls={controls}
        display={display}
        draft={draft}
        setDraft={setDraft}
        editing={editing}
        setEditing={setEditing}
        submit={submit}
        onBack={back}
        onForward={forward}
        canBack={active.index > 0}
        canForward={active.index < active.history.length - 1}
        onReload={() => setReloadKey((key) => key + 1)}
        onShare={share}
        onToggleSidebar={() => setSidebarOpen((value) => !value)}
        sidebarOpen={sidebarOpen}
        onNewTab={() => newTab()}
        suggestions={suggestions}
        onPickSuggestion={(site) => {
          go({ type: 'site', key: site.key });
          setEditing(false);
        }}
        secure={!!entry.url || entry.type === 'site'}
      />

      <SafariTabBar
        tabs={tabs}
        activeId={activeId}
        onSelect={setActiveId}
        onClose={closeTab}
        onNewTab={() => newTab()}
      />

      {copied && (
        <div className="absolute left-1/2 top-[104px] z-20 -translate-x-1/2 rounded-lg bg-neutral-900/85 px-3 py-1.5 text-[12px] text-white shadow-lg">
          Link copied
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {sidebarOpen && (
          <SafariSidebar
            onOpen={(next) => go(next)}
            onClose={() => setSidebarOpen(false)}
          />
        )}

        <div className="min-h-0 flex-1 overflow-hidden">
          <BrowserView key={reloadKey} entry={entry} onNavigate={go} />
        </div>
      </div>
    </div>
  );
}
