import { ExternalLink } from 'lucide-react';
import StartPage from './StartPage';
import AppleSite from './sites/AppleSite';
import WikiSite from './sites/WikiSite';
import CeramicsSite from './sites/CeramicsSite';
import SurfaceSite from './sites/SurfaceSite';
import RecipeSite from './sites/RecipeSite';
import YouTubeSite from './sites/YouTubeSite';
import { embedSource } from '@/lib/safariSites';

const PAGES = {
  apple: AppleSite,
  wiki: WikiSite,
  ceramics: CeramicsSite,
  surface: SurfaceSite,
  recipe: RecipeSite,
  youtube: YouTubeSite,
};

export default function BrowserView({ entry, onNavigate }) {
  if (!entry || entry.type === 'start') {
    return (
      <div className="h-full overflow-y-auto bg-[#fbfafa] mac-scroll">
        <StartPage onOpen={(key) => onNavigate({ type: 'site', key })} />
      </div>
    );
  }

  if (entry.type === 'site') {
    const Page = PAGES[entry.key];
    if (!Page) {
      return (
        <div className="p-10 text-center text-[13px] text-neutral-500">This page is not available.</div>
      );
    }
    return (
      <div className="h-full overflow-y-auto bg-white mac-scroll">
        <Page onNavigate={onNavigate} />
      </div>
    );
  }

  return <FrameView url={entry.url} />;
}

function FrameView({ url }) {
  const src = embedSource(url);
  const host = String(url)
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '');

  return (
    <div className="relative h-full bg-white">
      <iframe
        src={src}
        title={host}
        referrerPolicy="no-referrer"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full border-0"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-2">
        <button
          type="button"
          onClick={() => window.open(url, '_blank', 'noopener')}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-neutral-900/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur hover:bg-neutral-900"
        >
          <ExternalLink size={11} /> Open in New Tab
        </button>
      </div>
    </div>
  );
}
