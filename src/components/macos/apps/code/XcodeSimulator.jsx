import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function XcodeSimulator({ ready }) {
  return (
    <div className="hidden w-[228px] shrink-0 flex-col items-center justify-center gap-3 border-l border-black/40 bg-[#141417] p-3 md:flex">
      <div
        className={cn(
          'flex w-full flex-col items-center gap-2.5 rounded-xl border border-white/10 bg-gradient-to-b from-[#2C2C33] to-[#1A1A1F] p-4 shadow-xl transition-opacity',
          ready ? 'opacity-100' : 'opacity-40',
        )}
      >
        <Sparkles size={26} className="text-[#5AC8FA]" />
        <p className="text-[13px] font-semibold text-white">Hello, Tahoe</p>
        <p className="text-center text-[10px] leading-snug text-white/50">
          Liquid glass, live controls and a real desktop.
        </p>
        <div className="mt-1 flex h-5 w-9 items-center rounded-full bg-[#30D158]/80 px-0.5">
          <span className="ml-auto h-4 w-4 rounded-full bg-white shadow" />
        </div>
        <span className="rounded-md bg-[#0A84FF] px-2 py-1 text-[10px] font-medium text-white">
          Change Greeting
        </span>
      </div>
      <p className="text-[9.5px] text-white/40">
        {ready ? 'Simulator · macOS 26.0' : 'Build to preview'}
      </p>
    </div>
  );
}
