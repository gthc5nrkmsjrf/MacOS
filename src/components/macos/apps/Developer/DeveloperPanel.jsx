import { CheckCircle2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_STYLE = {
  'Ready to Submit': 'bg-[#0A84FF]/15 text-[#0A84FF]',
  'Waiting for Review': 'bg-[#FF9F0A]/15 text-[#C77800]',
  'In Review': 'bg-[#BF5AF2]/15 text-[#8E44C9]',
  Live: 'bg-[#30D158]/20 text-[#1F9E43]',
};

export function AccountPanel() {
  return (
    <div className="flex flex-col gap-3">
      <div className="tahoe-card flex items-center gap-3 rounded-xl p-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#5AC8FA] to-[#0A84FF] text-[15px] font-semibold text-white">
          SD
        </span>
        <div>
          <p className="text-[13px] font-semibold text-[rgb(var(--mac-text))]">Sequoia Developer</p>
          <p className="text-[11px] text-[rgb(var(--mac-text-2))]">
            Apple Developer Program · Team 7A4F9K2Q8L
          </p>
        </div>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-[#30D158]/15 px-2 py-[3px] text-[10px] font-semibold text-[#1F9E43]">
          <CheckCircle2 size={10} />
          Active
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: 'Membership', value: 'Individual' },
          { label: 'Renews', value: 'Dec 7, 2027' },
          { label: 'Agreements', value: 'Signed' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-2.5"
          >
            <p className="text-[10px] uppercase tracking-wide text-[rgb(var(--mac-text-3))]">
              {item.label}
            </p>
            <p className="mt-0.5 text-[12px] font-medium text-[rgb(var(--mac-text))]">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppsPanel({ apps, onSubmit, onAdd, draft, onDraft }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(event) => onDraft(event.target.value)}
          placeholder="New app name"
          className="h-7 flex-1 rounded-md border border-[var(--mac-border)] bg-[rgb(var(--mac-field))] px-2 text-[11.5px] text-[rgb(var(--mac-text))] outline-none"
        />
        <button
          type="button"
          onClick={onAdd}
          disabled={!draft.trim()}
          className="rounded-md bg-[var(--mac-accent)] px-2.5 py-1.5 text-[11px] font-semibold text-white disabled:opacity-50"
        >
          New App
        </button>
      </div>

      {apps.map((app) => (
        <div
          key={app.id}
          className="flex items-center gap-3 rounded-xl border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#5AC8FA] to-[#0A84FF] text-[12px] font-semibold text-white">
            {app.name.slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium text-[rgb(var(--mac-text))]">
              {app.name}
            </p>
            <p className="truncate text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {app.bundle} · v{app.version}
            </p>
          </div>
          <span
            className={cn(
              'shrink-0 rounded-full px-2 py-[3px] text-[10px] font-semibold',
              STATUS_STYLE[app.status] || 'bg-[var(--mac-hover)] text-[rgb(var(--mac-text-2))]',
            )}
          >
            {app.status}
          </span>
          <button
            type="button"
            onClick={() => onSubmit(app.id)}
            disabled={app.status !== 'Ready to Submit'}
            className="shrink-0 rounded-md bg-[var(--mac-hover)] px-2 py-1 text-[10.5px] font-medium text-[rgb(var(--mac-text))] disabled:opacity-40"
          >
            Submit
          </button>
        </div>
      ))}
    </div>
  );
}

export function CertificatesPanel({ certificates }) {
  return (
    <div className="flex flex-col gap-2">
      {certificates.map((certificate) => (
        <div
          key={certificate.name}
          className="flex items-center gap-3 rounded-xl border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-3"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-medium text-[rgb(var(--mac-text))]">
              {certificate.name}
            </p>
            <p className="text-[10.5px] text-[rgb(var(--mac-text-3))]">
              {certificate.type} · expires {certificate.expires}
            </p>
          </div>
          <span className="rounded-full bg-[#30D158]/15 px-2 py-[3px] text-[10px] font-semibold text-[#1F9E43]">
            Valid
          </span>
        </div>
      ))}
    </div>
  );
}

const RESOURCES = [
  {
    title: 'Human Interface Guidelines',
    body: 'Design principles, materials and layout for macOS 26.',
  },
  {
    title: 'App Store Review Guidelines',
    body: 'What App Review checks before your build goes live.',
  },
  {
    title: 'TestFlight',
    body: 'Invite testers and collect feedback before release.',
  },
  {
    title: 'Xcode Cloud',
    body: 'Build, test and distribute from the cloud on every commit.',
  },
];

export function ResourcesPanel() {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {RESOURCES.map((resource) => (
        <div
          key={resource.title}
          className="rounded-xl border border-[var(--mac-border)] bg-[rgb(var(--mac-panel))] p-3"
        >
          <p className="flex items-center gap-1 text-[12px] font-medium text-[rgb(var(--mac-text))]">
            {resource.title}
            <ExternalLink size={10} className="text-[rgb(var(--mac-text-3))]" />
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-[rgb(var(--mac-text-2))]">
            {resource.body}
          </p>
        </div>
      ))}
    </div>
  );
}
