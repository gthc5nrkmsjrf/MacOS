import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function LoginScreen({ wallpaperStyle, locked, onLogin }) {
  const [password, setPassword] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    const focus = window.setTimeout(() => inputRef.current?.focus(), 350);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(focus);
    };
  }, []);

  const submit = (event) => {
    event.preventDefault();
    if (password.length > 0 && password.length < 4) {
      setShake(true);
      window.setTimeout(() => setShake(false), 400);
      return;
    }
    onLogin();
  };

  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="fixed inset-0 z-[900] flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-cover bg-center" style={wallpaperStyle} />
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[26px]" />

      <div className="absolute left-0 right-0 top-4 flex flex-col items-center text-white/90">
        <div className="text-[13px] font-medium">{date}</div>
        <div className="text-[34px] font-semibold leading-tight tabular-nums tracking-tight">{time}</div>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-gradient-to-br from-slate-300 to-slate-500 text-[30px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
          S
        </div>
        <div className="mt-3 text-[15px] font-medium text-white">Sequoia</div>
        <div className="text-[11.5px] text-white/60">
          {locked ? 'Locked' : 'MacBook Pro'}
        </div>

        <form onSubmit={submit} className="mt-4">
          <div
            className={`flex h-[30px] w-[196px] items-center gap-1.5 rounded-[6px] border border-white/25 bg-white/15 px-2 backdrop-blur-md ${shake ? 'animate-pulse' : ''}`}
          >
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter Password"
              aria-label="Password"
              className="w-full bg-transparent text-[12px] text-white outline-none placeholder:text-white/55"
            />
            <button
              type="submit"
              aria-label="Log in"
              className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white/25 text-white transition hover:bg-white/40"
            >
              <ArrowRight size={11} />
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={onLogin}
          className="mt-3 text-[11px] text-white/60 transition hover:text-white/90"
        >
          Touch ID or press Return to log in
        </button>
      </div>

      <div className="absolute bottom-6 text-[11px] text-white/45">macOS Sequoia 15.6</div>
    </div>
  );
}
