import { useEffect, useRef } from 'react';
import AppleLogo from '../AppleLogo';

export default function BootScreen({ onDone }) {
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const timer = window.setTimeout(() => done.current?.(), 2900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-black">
      <AppleLogo className="h-[72px] w-[72px] text-white/90" />
      <div className="mt-16 h-[5px] w-[186px] overflow-hidden rounded-full bg-white/20">
        <div className="h-full rounded-full bg-white mac-boot-progress" />
      </div>
    </div>
  );
}
