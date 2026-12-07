import { useEffect, useRef, useState } from 'react';
import { Camera, Check, RefreshCw, X } from 'lucide-react';
import { toStoredImage } from '@/lib/imageUtils';

export default function CameraCapture({ onCapture, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [shot, setShot] = useState(null);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('This browser cannot access a camera.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setReady(true);
      } catch (err) {
        setError(
          err?.name === 'NotAllowedError' || err?.name === 'SecurityError'
            ? 'Camera access is blocked. Allow camera access for this site, then try again.'
            : 'No camera was found on this device.',
        );
      }
    }

    start();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const capture = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const stored = await toStoredImage(canvas.toDataURL('image/jpeg', 0.9));
    setShot(stored);
  };

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4 mac-fade-in">
      <div className="w-[320px] max-w-full rounded-[16px] border border-white/15 bg-[#1C1C1E] p-3 text-white shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[12px] font-semibold">Camera</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close camera"
            className="flex h-6 w-6 items-center justify-center rounded-full text-white/70 hover:bg-white/10"
          >
            <X size={14} />
          </button>
        </div>

        {error ? (
          <div className="rounded-[10px] bg-white/5 px-3 py-6 text-center text-[11.5px] leading-relaxed text-white/70">
            {error}
          </div>
        ) : shot ? (
          <img
            src={shot}
            alt="Captured"
            className="aspect-[4/3] w-full rounded-[10px] object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="aspect-[4/3] w-full rounded-[10px] bg-black object-cover"
            style={{ transform: 'scaleX(-1)' }}
          />
        )}

        <div className="mt-3 flex items-center justify-center gap-2">
          {shot ? (
            <>
              <button
                type="button"
                onClick={() => setShot(null)}
                className="flex items-center gap-1.5 rounded-[8px] px-3 py-[6px] text-[11.5px] text-white/80 hover:bg-white/10"
              >
                <RefreshCw size={12} /> Retake
              </button>
              <button
                type="button"
                onClick={() => onCapture(shot)}
                className="flex items-center gap-1.5 rounded-[8px] bg-[#0A84FF] px-3 py-[6px] text-[11.5px] font-medium text-white hover:brightness-110"
              >
                <Check size={12} /> Use Photo
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={capture}
              disabled={!!error || !ready}
              aria-label="Take photo"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-black shadow disabled:opacity-30"
            >
              <Camera size={19} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
