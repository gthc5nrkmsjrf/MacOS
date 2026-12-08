import { useRef } from 'react';

export default function XcodeEditor({ file, onChange }) {
  const numbersRef = useRef(null);
  const lines = file.content.split('\n');

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden bg-[#1F1F23]">
      <div
        ref={numbersRef}
        className="w-[38px] shrink-0 select-none overflow-hidden border-r border-black/40 bg-[#19191C] py-2 text-right font-mono text-[10.5px] leading-[18px] text-neutral-600"
      >
        {lines.map((_, index) => (
          <div key={index} className="pr-2">
            {index + 1}
          </div>
        ))}
      </div>
      <textarea
        value={file.content}
        onChange={(event) => onChange(event.target.value)}
        onScroll={(event) => {
          if (numbersRef.current) numbersRef.current.scrollTop = event.target.scrollTop;
        }}
        spellCheck={false}
        wrap="off"
        className="mac-scroll h-full w-full resize-none bg-transparent px-3 py-2 font-mono text-[11.5px] leading-[18px] text-[#D7DAE0] outline-none"
      />
    </div>
  );
}
