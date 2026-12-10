const STORAGE_KEY = 'macos.messages';

export const THREADS = [
  {
    id: 'mom',
    name: 'Mom',
    color: 'from-rose-400 to-rose-600',
    messages: [
      { id: 'm1', from: 'them', text: 'Are you coming over for dinner on Sunday?', time: '9:12 AM' },
      { id: 'm2', from: 'me', text: 'I’ll be there around 6 🍝', time: '9:14 AM' },
      { id: 'm3', from: 'them', text: 'Perfect. Bring your appetite.', time: '9:15 AM' },
    ],
  },
  {
    id: 'alex',
    name: 'Alex Chen',
    color: 'from-sky-400 to-blue-600',
    messages: [
      { id: 'a1', from: 'them', text: 'Did you try the new Sequoia wallpaper yet?', time: 'Yesterday' },
      { id: 'a2', from: 'me', text: 'The wide-angle one is unreal on a big display.', time: 'Yesterday' },
      { id: 'a3', from: 'them', text: 'Send me a screenshot when you get a chance', time: 'Yesterday' },
    ],
  },
  {
    id: 'design',
    name: 'Design Team',
    color: 'from-violet-400 to-purple-600',
    messages: [
      { id: 'd1', from: 'them', who: 'Maya', text: 'The dock icons look sharper now.', time: '8:40 AM' },
      { id: 'd2', from: 'them', who: 'Ravi', text: 'Agreed — the squircle mask really helps.', time: '8:41 AM' },
      { id: 'd3', from: 'me', text: 'Icons land in the next drop.', time: '8:44 AM' },
    ],
  },
  {
    id: 'support',
    name: 'Apple Support',
    color: 'from-neutral-400 to-neutral-600',
    messages: [
      {
        id: 's1',
        from: 'them',
        text: 'Your MacBook Pro is covered by AppleCare+ until November 2027.',
        time: 'Monday',
      },
    ],
  },
];

export function loadThreads() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return Array.isArray(saved) && saved.length ? saved : THREADS;
  } catch {
    return THREADS;
  }
}

export function saveThreads(threads) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
  } catch {
    /* storage may be unavailable */
  }
}

export function initialsOf(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
