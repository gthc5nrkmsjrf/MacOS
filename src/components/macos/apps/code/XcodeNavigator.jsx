import { ChevronDown, FileCode, FileText } from 'lucide-react';
import { PROJECT } from '@/lib/xcodeProject';
import { cn } from '@/lib/utils';

export default function XcodeNavigator({ files, activeId, onSelect }) {
  return (
    <div className="hidden w-[186px] shrink-0 flex-col border-r border-black/40 bg-[#1B1B1E] md:flex">
      <div className="flex items-center gap-1 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
        <ChevronDown size={11} />
        {PROJECT.name}
      </div>
      <div className="flex flex-col gap-0.5 px-1">
        {files.map((file) => (
          <button
            key={file.id}
            type="button"
            onClick={() => onSelect(file.id)}
            className={cn(
              'flex items-center gap-1.5 rounded px-2 py-[4px] text-left text-[11px]',
              activeId === file.id
                ? 'bg-[#0A84FF]/25 text-white'
                : 'text-neutral-400 hover:bg-white/5',
            )}
          >
            {file.name.endsWith('.swift') ? (
              <FileCode size={11} className="shrink-0 text-[#F05138]" />
            ) : (
              <FileText size={11} className="shrink-0 text-neutral-500" />
            )}
            <span className="truncate">{file.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto border-t border-white/5 px-2 py-2 text-[9.5px] text-neutral-600">
        4 files · {PROJECT.target}
      </div>
    </div>
  );
}
