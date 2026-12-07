import { useEffect, useRef, useState } from 'react';
import WindowHeader from '../WindowHeader';
import { HOME, prettyPath } from '@/lib/fs';
import { executeCommand } from '@/lib/terminalCommands';

const USER = 'sequoia@macbook';

const INTRO = [
  'Last login: Thu Nov 13 09:02:11 on ttys000',
  'Type "help" for a list of commands.',
];

export default function TerminalApp({ controls, onOpenApp }) {
  const [lines, setLines] = useState(INTRO.map((text) => ({ kind: 'out', text })));
  const [cwd, setCwd] = useState(HOME);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scroller = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [lines, cwd]);

  const submit = () => {
    const command = value.trim();
    setValue('');
    setHistoryIndex(-1);
    if (!command) return;

    const echoed = { kind: 'cmd', text: command, cwd };
    const result = executeCommand(command, {
      cwd,
      history,
      onOpenApp,
      onClose: controls.onClose,
    });

    setHistory((current) => [command, ...current]);

    if (result.clear) {
      setLines([]);
      return;
    }

    setLines((current) => [
      ...current,
      echoed,
      ...(result.lines || []).map((text) => ({ kind: 'out', text })),
    ]);
    if (result.cwd && result.cwd !== cwd) setCwd(result.cwd);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#1f1f21]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        className="border-black/40 bg-[#2a2a2c]/95"
      >
        <div className="flex flex-1 items-center justify-center gap-2 text-[12px] font-medium text-neutral-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          sequoia — zsh — 80×24
        </div>
      </WindowHeader>

      <div
        ref={scroller}
        onClick={() => inputRef.current?.focus()}
        className="min-h-0 flex-1 overflow-y-auto px-3 py-2 font-mono text-[12.5px] leading-[1.55] text-[#e6e6e6] mac-scroll"
      >
        {lines.map((line, index) => (
          <div key={index} className="whitespace-pre-wrap break-words">
            {line.kind === 'cmd' ? (
              <>
                <span className="text-[#7ec699]">{USER}</span>
                <span className="text-[#8ab4f8]"> {prettyPath(line.cwd)} </span>
                <span className="text-[#e6e6e6]">% </span>
                {line.text}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}

        <div className="flex items-start gap-1">
          <span className="shrink-0 text-[#7ec699]">{USER}</span>
          <span className="shrink-0 text-[#8ab4f8]"> {prettyPath(cwd)} </span>
          <span className="shrink-0 text-[#e6e6e6]">%</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                submit();
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                const next = Math.min(historyIndex + 1, history.length - 1);
                if (history[next] !== undefined) {
                  setHistoryIndex(next);
                  setValue(history[next]);
                }
              }
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = historyIndex - 1;
                setHistoryIndex(next);
                setValue(next >= 0 ? history[next] || '' : '');
              }
            }}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
            className="min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-[#f2f2f2] caret-emerald-300 outline-none"
          />
        </div>
      </div>
    </div>
  );
}
