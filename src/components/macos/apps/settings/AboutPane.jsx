import AppleLogo from '../../AppleLogo';
import { Group, PaneHeader, Row } from './SettingsControls';

export default function AboutPane() {
  return (
    <div>
      <div className="flex flex-col items-center px-5 pb-1 pt-6">
        <AppleLogo className="h-11 w-11 text-[rgb(var(--mac-text))]" />
        <h2 className="mt-3 text-[19px] font-semibold tracking-tight">MacBook Pro</h2>
        <p className="mt-0.5 text-[11.5px] text-[rgb(var(--mac-text-2))]">14-inch, 2024</p>
      </div>

      <Group>
        <Row label="Chip" description="14-core CPU, 20-core GPU">
          <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">Apple M4 Pro</span>
        </Row>
        <Row label="Memory">
          <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">24 GB</span>
        </Row>
        <Row label="Startup disk">
          <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">Macintosh HD</span>
        </Row>
        <Row label="Serial number">
          <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">C02Z4SEQUOIA</span>
        </Row>
        <Row label="macOS">
          <span className="text-[11.5px] text-[rgb(var(--mac-text-2))]">Sequoia 15.6</span>
        </Row>
      </Group>

      <p className="mx-5 mt-4 text-[10.5px] leading-snug text-[rgb(var(--mac-text-3))]">
        Regulatory certification, limited warranty and AppleCare information is available in
        System Information.
      </p>
    </div>
  );
}
