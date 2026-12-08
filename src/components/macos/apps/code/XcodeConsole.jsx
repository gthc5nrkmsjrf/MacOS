import { PROJECT } from '@/lib/xcodeProject';

export default function XcodeConsole({ lines, running }) {
  return (
    <div className="mac-scroll h-[124px] shrink-0 overflow-auto border-t border-black/50 bg-[#151518] px-3 py-2 font-mono text-[10.5px] leading-[16px]">
      <p className="text-neutral-500">Build · {PROJECT.scheme}</p>
      {lines.map((line, index) => (
        <p
          key={`${line}-${index}`}
          className={
            line.includes('succeeded')
              ? 'text-[#30D158]'
              : line.startsWith('error')
                ? 'text-[#FF453A]'
                : 'text-neutral-300'
          }
        >
          {line}
        </p>
      ))}
      {running && <p className="text-neutral-500">▸ compiling…</p>}
      {!lines.length && !running && (
        <p className="text-neutral-600">Ready. Press Run to build {PROJECT.scheme}.</p>
      )}
    </div>
  );
}
