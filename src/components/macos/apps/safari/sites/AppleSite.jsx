import { Image } from '@/components/ui/image';

const HERO =
  'https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/34336b697_safari_hero_alt__cp1ug57r12oi_large.jpg';

const NAV = ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision', 'AirPods', 'Support'];

export default function AppleSite({ onNavigate }) {
  return (
    <div className="bg-white text-neutral-900">
      <nav className="sticky top-0 z-10 flex items-center justify-center gap-4 overflow-x-auto border-b border-neutral-200 bg-white/85 px-4 py-2 text-[11.5px] text-neutral-600 backdrop-blur sm:gap-6">
        {NAV.map((item) => (
          <span key={item} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </nav>

      <section className="bg-black px-6 pb-10 pt-9 text-center text-white">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">Safari</p>
        <h1 className="mt-2 text-[32px] font-semibold leading-tight tracking-tight sm:text-[44px]">
          Fast. Private. Powerful.
        </h1>
        <p className="mx-auto mt-3 max-w-[520px] text-[13.5px] leading-relaxed text-white/65">
          Safari is the best way to experience the internet on every Apple device. It’s built to
          protect your privacy, and it’s faster than ever on macOS Sequoia.
        </p>
        <div className="mx-auto mt-7 max-w-[860px] overflow-hidden rounded-2xl ring-1 ring-white/10">
          <Image
            src={HERO}
            alt="Safari on Mac, iPad and iPhone"
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-[12.5px]">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'site', key: 'wiki' })}
            className="rounded-full bg-[#0071E3] px-4 py-2 font-medium text-white hover:brightness-110"
          >
            What’s new in Sequoia
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'site', key: 'surface' })}
            className="rounded-full border border-white/25 px-4 py-2 font-medium text-white/85 hover:bg-white/10"
          >
            Visit the Bookstore
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-[900px] grid-cols-1 gap-4 px-6 py-10 sm:grid-cols-3">
        {[
          {
            title: 'Built-in privacy',
            body: 'Prevent cross-site tracking by default, and see exactly who tried with the Privacy Report.',
          },
          {
            title: 'Profiles',
            body: 'Keep work, study and weekend browsing in separate spaces, each with its own favourites.',
          },
          {
            title: 'Highlights',
            body: 'Key information from a page — directions, hours, phone numbers — surfaced as you read.',
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl bg-neutral-50 p-5">
            <h3 className="text-[14px] font-semibold">{card.title}</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-neutral-600">{card.body}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-neutral-200 px-6 py-6 text-center text-[11px] text-neutral-400">
        Rendered inside the Safari window of this desktop · Apple-inspired demo content
      </footer>
    </div>
  );
}
