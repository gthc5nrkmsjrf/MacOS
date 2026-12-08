const FACTS = [
  ['Developer', 'Apple Inc.'],
  ['OS family', 'macOS · Unix-like'],
  ['Announced', 'June 10, 2024'],
  ['Released', 'September 16, 2024'],
  ['Latest release', '15.6 (24G84)'],
  ['Preceded by', 'macOS 14 Sonoma'],
  ['Kernel type', 'Hybrid (XNU)'],
  ['License', 'Proprietary'],
];

const SECTIONS = [
  {
    title: 'Overview',
    body: `macOS Sequoia is the fifteenth major release of macOS, announced at WWDC on June 10, 2024 and released on September 16, 2024. It is named after Sequoia National Park in California, continuing the state-landmark naming scheme introduced in 2013. Sequoia refines the desktop rather than reinventing it: window management, screen sharing and the system apps received most of the attention.`,
  },
  {
    title: 'Window tiling',
    body: `Sequoia introduces built-in window tiling. Dragging a window to the edge of the display snaps it into a half, quarter or full-width position, and a green-button menu offers the same arrangements. Third-party window managers are no longer required for basic layouts, and keyboard shortcuts can be assigned to each arrangement in System Settings.`,
  },
  {
    title: 'iPhone Mirroring',
    body: `iPhone Mirroring brings the iPhone screen to the Mac. The phone can stay locked in a pocket while its apps, notifications and files are used from the desktop, and dragged content moves between the two devices without a cable. The feature requires an iPhone running iOS 18 and both devices signed in to the same Apple Account.`,
  },
  {
    title: 'Passwords',
    body: `A new Passwords app replaces the Keychain Access utility for everyday use. It stores passwords, passkeys, verification codes and Wi-Fi credentials, syncs through iCloud, and warns about reused, leaked or weak passwords. Keychain Access remains available for developers and advanced certificate work.`,
  },
  {
    title: 'Safari',
    body: `Safari in Sequoia gains Highlights, which surfaces useful details from a page as it loads, and a redesigned Reader that includes a table of contents and a summary. Viewer controls move into a single toolbar menu, and the start page becomes more configurable. The browser continues to block cross-site trackers by default and reports them in the Privacy Report.`,
  },
];

export default function WikiSite({ onNavigate }) {
  return (
    <div className="bg-white">
      <div className="border-b border-neutral-200 px-5 py-2 text-[11px] text-neutral-500">
        <span className="mr-2 font-serif text-[13px] font-semibold text-neutral-700">WIKIPEDIA</span>
        The Free Encyclopedia
      </div>

      <article className="mx-auto max-w-[820px] px-5 py-6 sm:px-8">
        <h1 className="border-b border-neutral-300 pb-2 font-serif text-[30px] leading-tight text-neutral-900">
          macOS Sequoia
        </h1>
        <p className="mt-2 text-[11.5px] text-neutral-500">
          From Wikipedia, the free encyclopedia
        </p>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row-reverse sm:items-start">
          <aside className="w-full shrink-0 rounded-md border border-neutral-300 bg-neutral-50 p-3 text-[11.5px] sm:w-[240px]">
            <div className="mb-2 text-center font-semibold text-neutral-800">macOS Sequoia</div>
            <div className="mb-3 rounded bg-gradient-to-br from-neutral-200 to-neutral-400 py-8 text-center text-[11px] font-medium text-neutral-600">
              Version 15
            </div>
            <dl className="space-y-1.5">
              {FACTS.map(([term, value]) => (
                <div key={term} className="flex gap-2">
                  <dt className="w-[86px] shrink-0 font-medium text-neutral-600">{term}</dt>
                  <dd className="text-neutral-700">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] leading-relaxed text-neutral-800">
              <strong>macOS Sequoia</strong> (version 15) is the fifteenth major release of{' '}
              <span className="text-[#3366CC]">macOS</span>, Apple’s desktop operating system. It
              succeeded macOS Sonoma and was followed by macOS Tahoe in 2025. Sequoia emphasises
              window management, continuity with iPhone and a quieter, more private browser.
            </p>

            {SECTIONS.map((section) => (
              <section key={section.title} className="mt-5">
                <h2 className="border-b border-neutral-200 pb-1 font-serif text-[19px] text-neutral-900">
                  {section.title}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-neutral-800">
                  {section.body}
                </p>
              </section>
            ))}

            <section className="mt-5">
              <h2 className="border-b border-neutral-200 pb-1 font-serif text-[19px] text-neutral-900">
                See also
              </h2>
              <ul className="mt-2 space-y-1 text-[13px] text-[#3366CC]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'site', key: 'apple' })}
                    className="hover:underline"
                  >
                    Safari (web browser)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'start' })}
                    className="hover:underline"
                  >
                    Back to the Start Page
                  </button>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
