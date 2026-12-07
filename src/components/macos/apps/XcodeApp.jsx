import { useEffect, useRef, useState } from 'react';
import { Hammer, Play, Square } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import XcodeNavigator from './xcode/XcodeNavigator';
import XcodeEditor from './xcode/XcodeEditor';
import XcodeConsole from './xcode/XcodeConsole';
import XcodeSimulator from './xcode/XcodeSimulator';
import { BUILD_STEPS, PROJECT } from '@/lib/xcodeProject';

export default function XcodeApp({ controls }) {
  const [files, setFiles] = useState(PROJECT.files);
  const [activeId, setActiveId] = useState('content');
  const [lines, setLines] = useState([]);
  const [running, setRunning] = useState(false);
  const [built, setBuilt] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = () => {
    if (running) return;
    window.clearInterval(timer.current);
    setRunning(true);
    setBuilt(false);
    setLines([]);
    let index = 0;
    timer.current = window.setInterval(() => {
      setLines((current) => [...current, BUILD_STEPS[index]]);
      index += 1;
      if (index >= BUILD_STEPS.length) {
        window.clearInterval(timer.current);
        setRunning(false);
        setBuilt(true);
      }
    }, 260);
  };

  const stop = () => {
    window.clearInterval(timer.current);
    setRunning(false);
  };

  const active = files.find((file) => file.id === activeId) || files[0];

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#1B1B1E]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        className="border-black/50 bg-[#2A2A2E]"
      >
        <div className="flex flex-1 items-center gap-2">
          <button
            type="button"
            onClick={run}
            className="flex h-5 w-6 items-center justify-center rounded text-[#30D158] hover:bg-white/10"
            aria-label="Run"
          >
            <Play size={11} className="fill-current" />
          </button>
          <button
            type="button"
            onClick={stop}
            className="flex h-5 w-6 items-center justify-center rounded text-neutral-400 hover:bg-white/10"
            aria-label="Stop"
          >
            <Square size={9} className="fill-current" />
          </button>
          <span className="text-[11px] font-medium text-neutral-300">{PROJECT.scheme}</span>
          <span className="text-[10px] text-neutral-500">· {PROJECT.target}</span>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-neutral-500">
            <Hammer size={10} />
            {running ? 'Building…' : built ? 'Build succeeded' : 'Ready'}
          </span>
        </div>
      </WindowHeader>

      <div className="flex min-h-0 flex-1">
        <XcodeNavigator files={files} activeId={activeId} onSelect={setActiveId} />

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[24px] shrink-0 items-center gap-2 border-b border-black/40 bg-[#232327] px-3 text-[10px] text-neutral-400">
            <span>{active.name}</span>
            <span className="text-neutral-600">· Swift</span>
          </div>

          <XcodeEditor
            file={active}
            onChange={(content) =>
              setFiles((current) =>
                current.map((file) => (file.id === active.id ? { ...file, content } : file)),
              )
            }
          />

          <XcodeConsole lines={lines} running={running} />
        </div>

        <XcodeSimulator ready={built} />
      </div>
    </div>
  );
}
