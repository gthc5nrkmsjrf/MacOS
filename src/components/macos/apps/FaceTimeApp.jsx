import { useEffect, useState } from 'react';
import { Mic, MicOff, Phone, Video, VideoOff, PhoneOff, Search } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import { cn } from '@/lib/utils';

const RECENTS = [
  { id: 'mom', name: 'Mom', detail: 'Outgoing · Today, 9:04 AM', video: true },
  { id: 'alex', name: 'Alex Chen', detail: 'Incoming · Yesterday, 6:22 PM', video: true },
  { id: 'design', name: 'Design Team', detail: 'Missed · Monday, 11:15 AM', video: false },
  { id: 'ravi', name: 'Ravi Patel', detail: 'Outgoing · Sunday, 8:03 PM', video: false },
];

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function FaceTimeApp({ controls }) {
  const [call, setCall] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [video, setVideo] = useState(true);

  useEffect(() => {
    if (!call) return undefined;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [call]);

  const start = (person) => {
    setSeconds(0);
    setMuted(false);
    setVideo(true);
    setCall(person);
  };

  const hangUp = () => setCall(null);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f4f3f1]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        className={call ? 'border-black/40 bg-[#2a2a2c]/95' : undefined}
      >
        <div className="flex flex-1 justify-center">
          <span
            className={cn(
              'text-[13px] font-semibold',
              call ? 'text-neutral-200' : 'text-neutral-600',
            )}
          >
            FaceTime
          </span>
        </div>
      </WindowHeader>

      {call ? (
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#3a3a3c] to-[#111112]">
          <div className="flex flex-col items-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-[18px] font-semibold text-white">
              {initials(call.name)}
            </span>
            <p className="mt-3 text-[15px] font-medium text-white">{call.name}</p>
            <p className="mt-0.5 text-[12px] tabular-nums text-white/55">{clock}</p>
          </div>

          <div className="absolute right-3 top-3 flex h-[62px] w-[92px] items-center justify-center overflow-hidden rounded-md border border-white/15 bg-gradient-to-br from-neutral-600 to-neutral-800">
            {video ? (
              <span className="text-[10px] font-medium text-white/55">You</span>
            ) : (
              <VideoOff size={16} className="text-white/45" />
            )}
          </div>

          <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3">
            <CallButton
              label={muted ? 'Unmute' : 'Mute'}
              active={muted}
              onClick={() => setMuted((value) => !value)}
            >
              {muted ? <MicOff size={16} /> : <Mic size={16} />}
            </CallButton>
            <CallButton
              label={video ? 'Turn video off' : 'Turn video on'}
              active={!video}
              onClick={() => setVideo((value) => !value)}
            >
              {video ? <Video size={16} /> : <VideoOff size={16} />}
            </CallButton>
            <button
              type="button"
              onClick={hangUp}
              aria-label="End call"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF3B30] text-white hover:brightness-110"
            >
              <PhoneOff size={17} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col bg-white">
          <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2">
            <div className="flex flex-1 items-center gap-1.5 rounded-md bg-black/[0.05] px-2 py-1">
              <Search size={11} className="text-neutral-500" />
              <input
                placeholder="Search"
                aria-label="Search calls"
                className="w-full bg-transparent text-[11.5px] outline-none placeholder:text-neutral-500"
              />
            </div>
            <span className="text-[11px] text-neutral-400">Recents</span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto mac-scroll">
            {RECENTS.map((person) => (
              <div
                key={person.id}
                className="flex items-center gap-3 border-b border-black/[0.06] px-3 py-2.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-[12px] font-semibold text-white">
                  {initials(person.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-neutral-800">
                    {person.name}
                  </p>
                  <p className="truncate text-[11px] text-neutral-500">{person.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => start(person)}
                  aria-label={`Call ${person.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34C759]/12 text-[#28a745] hover:bg-[#34C759]/20"
                >
                  {person.video ? <Video size={15} /> : <Phone size={14} />}
                </button>
              </div>
            ))}
          </div>

          <p className="border-t border-black/10 px-3 py-1.5 text-[10.5px] text-neutral-400">
            Calls are simulated on this desktop.
          </p>
        </div>
      )}
    </div>
  );
}

function CallButton({ label, active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors',
        active ? 'bg-white text-neutral-900' : 'bg-white/15 hover:bg-white/25',
      )}
    >
      {children}
    </button>
  );
}
