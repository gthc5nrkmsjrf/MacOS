import { useState } from 'react';
import WindowHeader from '../WindowHeader';
import DeveloperSidebar from './developer/DeveloperSidebar';
import {
  AccountPanel,
  AppsPanel,
  CertificatesPanel,
  ResourcesPanel,
} from './developer/DeveloperPanels';

const SEED_APPS = [
  {
    id: 'a1',
    name: 'Sequoia Desktop',
    bundle: 'app.base44.sequoia',
    version: '1.4.0',
    status: 'Ready to Submit',
    updated: 'Dec 4, 2026',
  },
  {
    id: 'a2',
    name: 'Tahoe Widgets',
    bundle: 'app.base44.widgets',
    version: '0.9.2',
    status: 'Waiting for Review',
    updated: 'Nov 28, 2026',
  },
  {
    id: 'a3',
    name: 'Shortcuts Kit',
    bundle: 'app.base44.shortcuts',
    version: '1.0.1',
    status: 'In Review',
    updated: 'Dec 1, 2026',
  },
];

const CERTIFICATES = [
  {
    name: 'Apple Development: Sequoia Developer',
    type: 'Development',
    expires: 'Jun 12, 2027',
  },
  {
    name: 'Developer ID Application',
    type: 'Distribution',
    expires: 'Mar 3, 2028',
  },
];

export default function DeveloperApp({ controls }) {
  const [section, setSection] = useState('account');
  const [apps, setApps] = useState(SEED_APPS);
  const [draft, setDraft] = useState('');

  const submit = (id) =>
    setApps((current) =>
      current.map((app) =>
        app.id === id
          ? { ...app, status: 'Waiting for Review', updated: new Date().toDateString() }
          : app,
      ),
    );

  const addApp = () => {
    if (!draft.trim()) return;
    const slug = draft.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
    setApps((current) => [
      ...current,
      {
        id: `a${Date.now()}`,
        name: draft.trim(),
        bundle: `app.base44.${slug || 'newapp'}`,
        version: '1.0.0',
        status: 'Ready to Submit',
        updated: new Date().toDateString(),
      },
    ]);
    setDraft('');
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[rgb(var(--mac-window))]">
      <WindowHeader
        onClose={controls.onClose}
        onMinimize={controls.onMinimize}
        onZoom={controls.onZoom}
        title="Apple Developer"
      />

      <div className="flex min-h-0 flex-1">
        <DeveloperSidebar section={section} onSelect={setSection} />

        <div className="mac-scroll min-h-0 flex-1 overflow-y-auto p-4">
          <h2 className="mb-3 text-[15px] font-semibold capitalize text-[rgb(var(--mac-text))]">
            {section === 'apps' ? 'Apps' : section}
          </h2>

          {section === 'account' && <AccountPanel />}
          {section === 'apps' && (
            <AppsPanel
              apps={apps}
              onSubmit={submit}
              onAdd={addApp}
              draft={draft}
              onDraft={setDraft}
            />
          )}
          {section === 'certificates' && <CertificatesPanel certificates={CERTIFICATES} />}
          {section === 'resources' && <ResourcesPanel />}
        </div>
      </div>
    </div>
  );
}
