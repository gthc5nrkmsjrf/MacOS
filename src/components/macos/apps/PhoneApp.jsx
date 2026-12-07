import { useState } from 'react';
import { BatteryFull, ChevronLeft, Signal, Wifi } from 'lucide-react';
import WindowHeader from '../WindowHeader';
import PhoneHome from './phone/PhoneHome';
import PhoneCalculator from './phone/PhoneCalculator';
import PhoneReminders from './phone/PhoneReminders';
import PhonePhotos from './phone/PhonePhotos';
import PhoneSettings from './phone/PhoneSettings';

const TITLES = {
  calculator: 'Calculator',
  reminders: 'Reminders',
  photos: 'Photos',
  settings: 'Settings',
};

export default function PhoneApp({ controls, onOpenApp }) {
  const [screen, setScreen] = useState('home');
  const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#101013]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="iPhone Mirroring"
        className="border-black/60 bg-[#242428]"
      />

      <div className="flex min-h-0 flex-1 items-center justify-center p-3">
        <div className="relative flex h-full w-full max-w-[330px] flex-col overflow-hidden rounded-[40px] border-[8px] border-[#2C2C30] bg-black shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[32px] bg-gradient-to-b from-[#1E3A5F] via-[#284A70] to-[#0C1826]">
            <div className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-black" />

            <div className="flex h-7 shrink-0 items-center justify-between px-4 pt-1 text-[10px] font-semibold text-white">
              <span>{time}</span>
              <div className="flex items-center gap-1">
                <Signal size={10} />
                <Wifi size={10} />
                <BatteryFull size={12} />
              </div>
            </div>

            {screen === 'home' ? (
              <PhoneHome onOpen={setScreen} onOpenApp={onOpenApp} />
            ) : (
              <>
                <div className="flex h-7 shrink-0 items-center gap-1 px-2 text-white">
                  <button
                    type="button"
                    onClick={() => setScreen('home')}
                    className="flex items-center rounded p-0.5 hover:bg-white/15"
                    aria-label="Back to home"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <span className="text-[11px] font-semibold">{TITLES[screen]}</span>
                </div>
                <div className="mac-scroll min-h-0 flex-1 overflow-y-auto">
                  {screen === 'calculator' && <PhoneCalculator />}
                  {screen === 'reminders' && <PhoneReminders />}
                  {screen === 'photos' && <PhonePhotos />}
                  {screen === 'settings' && <PhoneSettings />}
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => setScreen('home')}
              className="mx-auto mb-1.5 mt-1 h-[4px] w-24 shrink-0 rounded-full bg-white/70"
              aria-label="Home"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
