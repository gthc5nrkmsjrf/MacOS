import { Zap, Wand2, Sun, Moon, Bell, CalendarDays, Terminal, Camera } from 'lucide-react';

const GLYPHS = {
  bolt: Zap,
  wand: Wand2,
  sun: Sun,
  moon: Moon,
  bell: Bell,
  calendar: CalendarDays,
  terminal: Terminal,
  camera: Camera,
};

export default function ShortcutGlyph({ glyph, className = 'h-4 w-4' }) {
  const Icon = GLYPHS[glyph] || Zap;
  return <Icon className={className} />;
}
