import AppIcon from './AppIcon';
import { cn } from '@/lib/utils';
import { extOf } from '@/lib/fs';

const COLORS = {
  txt: '#8E8E93',
  md: '#5E9CD3',
  pdf: '#E0524A',
  png: '#A45BD6',
  jpg: '#A45BD6',
  jpeg: '#A45BD6',
  heic: '#2FA7A0',
  gif: '#A45BD6',
  dmg: '#7C8794',
  pkg: '#7C8794',
  zip: '#C7A24A',
  app: '#3E9BEA',
};

export default function FileGlyph({ node, size = 18, className }) {
  if (!node) return null;

  if (node.app) {
    return (
      <span className={cn('block shrink-0', className)} style={{ width: size, height: size }}>
        <AppIcon app={node.app} />
      </span>
    );
  }

  if (node.type === 'dir') return <FolderGlyph size={size} className={className} />;

  const ext = extOf(node.name);
  const color = COLORS[ext] || '#B0B4BA';

  return (
    <svg
      viewBox="0 0 40 48"
      width={size}
      height={(size * 48) / 40}
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M4 6.5A3.5 3.5 0 0 1 7.5 3H24l12 11.5V41.5A3.5 3.5 0 0 1 32.5 45h-25A3.5 3.5 0 0 1 4 41.5z"
        fill="#FBFBFC"
        stroke="rgba(0,0,0,0.14)"
        strokeWidth="1"
      />
      <path d="M24 3l12 11.5H27.5A3.5 3.5 0 0 1 24 11z" fill="#E6E7EA" />
      {['png', 'jpg', 'jpeg', 'heic', 'gif'].includes(ext) ? (
        <>
          <rect x="9" y="19" width="22" height="15" rx="2" fill={color} opacity="0.22" />
          <circle cx="15" cy="24" r="2" fill={color} />
          <path d="M10 33l6-6 4 4 3-3 6 5z" fill={color} opacity="0.75" />
        </>
      ) : (
        <>
          <rect x="10" y="19" width="19" height="2.4" rx="1.2" fill={color} />
          <rect x="10" y="24.5" width="19" height="2.4" rx="1.2" fill={color} opacity="0.55" />
          <rect x="10" y="30" width="13" height="2.4" rx="1.2" fill={color} opacity="0.4" />
          <text
            x="20"
            y="40.5"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="700"
            fill={color}
            fontFamily="-apple-system, Helvetica, Arial, sans-serif"
          >
            {ext ? ext.toUpperCase().slice(0, 4) : 'TXT'}
          </text>
        </>
      )}
    </svg>
  );
}

export function FolderGlyph({ size = 18, className }) {
  return (
    <svg
      viewBox="0 0 64 52"
      width={size}
      height={(size * 52) / 64}
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M3 10.5C3 7.5 5.5 5 8.5 5h14.2c1.5 0 2.9.6 3.9 1.7l3.4 3.8h25.5c3 0 5.5 2.5 5.5 5.5v6H3z"
        fill="#6FB9E8"
      />
      <path
        d="M3 16h58v25.5c0 3-2.5 5.5-5.5 5.5h-47C5.5 47 3 44.5 3 41.5z"
        fill="url(#folderBody)"
      />
      <defs>
        <linearGradient id="folderBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7CC4F2" />
          <stop offset="100%" stopColor="#4A9FE0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function kindLabel(node) {
  if (!node) return '';
  if (node.kind) return node.kind;
  if (node.type === 'dir') return 'Folder';
  const ext = extOf(node.name);
  return ext ? `${ext.toUpperCase()} document` : 'Document';
}

export function sizeLabel(node) {
  if (!node || node.type === 'dir') return '--';
  const bytes = (node.content || '').length || 2048;
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function dateLabel(node) {
  if (!node?.modified) return '';
  return new Date(node.modified).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
