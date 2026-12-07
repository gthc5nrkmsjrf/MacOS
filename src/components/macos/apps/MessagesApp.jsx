import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Search } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import { initialsOf, loadThreads, saveThreads } from '@/lib/messagesData';
import { cn } from '@/lib/utils';

export default function MessagesApp({ controls }) {
  const [threads, setThreads] = useState(loadThreads);
  const [activeId, setActiveId] = useState(threads[0]?.id);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const scroller = useRef(null);

  const active = threads.find((thread) => thread.id === activeId) || threads[0];
  const visible = threads.filter((thread) =>
    thread.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => saveThreads(threads), [threads]);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [active?.messages.length, activeId]);

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    setThreads((current) =>
      current.map((thread) =>
        thread.id === active.id
          ? {
              ...thread,
              messages: [
                ...thread.messages,
                {
                  id: `${thread.id}-${Date.now()}`,
                  from: 'me',
                  text,
                  time: new Date().toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                  }),
                },
              ],
            }
          : thread,
      ),
    );
    setDraft('');
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f4f3f1]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
      >
        <div className="flex flex-1 justify-center">
          <span className="text-[13px] font-semibold text-neutral-600">Messages</span>
        </div>
      </WindowHeader>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[38%] min-w-[130px] max-w-[230px] shrink-0 flex-col border-r border-black/10 bg-[#eceae7]">
          <div className="px-2.5 pb-1.5 pt-2.5">
            <div className="flex items-center gap-1.5 rounded-md bg-black/[0.06] px-2 py-1">
              <Search size={11} className="text-neutral-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search conversations"
                className="w-full bg-transparent text-[11.5px] text-neutral-800 outline-none placeholder:text-neutral-500"
              />
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-1.5 pb-2 mac-scroll">
            {visible.map((thread) => {
              const last = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveId(thread.id)}
                  className={cn(
                    'mb-0.5 flex w-full items-start gap-2 rounded-md px-1.5 py-1.5 text-left',
                    active?.id === thread.id ? 'bg-[#007AFF] text-white' : 'hover:bg-black/[0.05]',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-semibold text-white',
                      thread.color,
                    )}
                  >
                    {initialsOf(thread.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold">{thread.name}</span>
                    <span
                      className={cn(
                        'block truncate text-[10.5px]',
                        active?.id === thread.id ? 'text-white/75' : 'text-neutral-500',
                      )}
                    >
                      {last ? last.text : 'No messages'}
                    </span>
                  </span>
                </button>
              );
            })}
            {!visible.length && (
              <p className="px-2 py-3 text-[11px] text-neutral-500">No conversations</p>
            )}
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col bg-white">
          <div className="flex h-[38px] shrink-0 items-center gap-2 border-b border-black/10 px-3">
            <span
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[9px] font-semibold text-white',
                active?.color,
              )}
            >
              {active ? initialsOf(active.name) : ''}
            </span>
            <span className="truncate text-[12.5px] font-semibold text-neutral-800">
              {active?.name}
            </span>
            <span className="ml-auto text-[11px] text-neutral-400">iMessage</span>
          </div>

          <div
            ref={scroller}
            className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-2.5 mac-scroll"
          >
            {active?.messages.map((message) => (
              <div key={message.id}>
                {message.who && (
                  <div className="mb-0.5 text-[10px] font-medium text-neutral-400">
                    {message.who}
                  </div>
                )}
                <div
                  className={cn(
                    'flex',
                    message.from === 'me' ? 'justify-end' : 'justify-start',
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[78%] rounded-[15px] px-3 py-1.5 text-[12.5px] leading-[1.35]',
                      message.from === 'me'
                        ? 'bg-[#007AFF] text-white'
                        : 'bg-[#e9e9eb] text-neutral-900',
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              </div>
            ))}
            {!active?.messages.length && (
              <p className="pt-8 text-center text-[12px] text-neutral-400">
                No messages yet — say hello.
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 border-t border-black/10 px-2.5 py-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="iMessage"
              aria-label="Message text"
              className="h-7 min-w-0 flex-1 rounded-full border border-neutral-300 bg-white px-3 text-[12px] text-neutral-800 outline-none focus:border-[#007AFF]"
            />
            <button
              type="button"
              onClick={send}
              disabled={!draft.trim()}
              aria-label="Send message"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007AFF] text-white disabled:opacity-30"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
