import { useState } from 'react';
import { Search, ExternalLink, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

const VIDEOS = [
  { id: 'jNQXAC9IVRw', title: 'Me at the zoo', channel: 'jawed', meta: '350M views · 19 yr ago' },
  { id: 'dQw4w9WgXcQ', title: 'Rick Astley — Never Gonna Give You Up', channel: 'Rick Astley', meta: '1.6B views · 16 yr ago' },
  { id: '9bZkp7q19f0', title: 'PSY — GANGNAM STYLE', channel: 'officialpsy', meta: '5.2B views · 13 yr ago' },
  { id: 'kJQP7kiw5Fk', title: 'Luis Fonsi — Despacito ft. Daddy Yankee', channel: 'Luis Fonsi', meta: '8.6B views · 9 yr ago' },
  { id: 'JGwWNGJdvx8', title: 'Ed Sheeran — Shape of You', channel: 'Ed Sheeran', meta: '6.4B views · 9 yr ago' },
  { id: 'fJ9rUzIMcZQ', title: 'Queen — Bohemian Rhapsody', channel: 'Queen Official', meta: '1.9B views · 16 yr ago' },
  { id: 'RgKAFK5djSk', title: 'Wiz Khalifa — See You Again ft. Charlie Puth', channel: 'Wiz Khalifa', meta: '6.6B views · 11 yr ago' },
  { id: 'OPf0YbXqDm0', title: 'Mark Ronson — Uptown Funk ft. Bruno Mars', channel: 'Mark Ronson', meta: '5.1B views · 11 yr ago' },
];

const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function YouTubeSite() {
  const [current, setCurrent] = useState(VIDEOS[0]);
  const [query, setQuery] = useState('');

  const search = () => {
    const q = query.trim();
    if (!q) return;
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, '_blank', 'noopener');
  };

  return (
    <div className="min-h-full bg-white">
      <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-2.5">
        <span className="flex items-center gap-1.5">
          <span className="flex h-6 w-9 items-center justify-center rounded-[6px] bg-[#FF0000]">
            <Play size={11} className="fill-white text-white" />
          </span>
          <span className="text-[16px] font-semibold tracking-tight text-neutral-900">YouTube</span>
        </span>
        <div className="mx-auto flex w-full max-w-[420px] items-center gap-2">
          <div className="flex h-8 flex-1 items-center gap-2 rounded-full border border-neutral-300 px-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              placeholder="Search"
              aria-label="Search YouTube"
              className="w-full bg-transparent text-[12.5px] text-neutral-800 outline-none placeholder:text-neutral-500"
            />
          </div>
          <button
            type="button"
            onClick={search}
            aria-label="Search"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          >
            <Search size={14} />
          </button>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1180px] gap-5 px-4 py-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-xl bg-black shadow-sm">
            <div className="relative aspect-video w-full">
              <iframe
                key={current.id}
                src={`https://www.youtube-nocookie.com/embed/${current.id}?rel=0`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
          <h2 className="mt-3 text-[16px] font-semibold leading-snug text-neutral-900">
            {current.title}
          </h2>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <div className="text-[12px] text-neutral-600">
              <span className="font-medium text-neutral-800">{current.channel}</span> · {current.meta}
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${current.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#007AFF] hover:underline"
            >
              <ExternalLink size={11} /> Watch on YouTube
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-2 text-[13px] font-semibold text-neutral-800">Up next</div>
          <div className="space-y-2">
            {VIDEOS.filter((video) => video.id !== current.id).map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setCurrent(video)}
                className={cn(
                  'flex w-full items-start gap-2 rounded-lg p-1.5 text-left transition hover:bg-neutral-100',
                )}
              >
                <span className="relative block h-[52px] w-[92px] shrink-0 overflow-hidden rounded-md bg-neutral-200">
                  <img
                    src={thumb(video.id)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 block text-[12px] font-medium leading-snug text-neutral-900">
                    {video.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-neutral-500">
                    {video.channel}
                  </span>
                  <span className="block truncate text-[11px] text-neutral-500">{video.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
