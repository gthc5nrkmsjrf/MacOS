export const HOME = '/Users/MShotts';
export const TRASH_DIR = `${HOME}/.Trash`;
const STORAGE_KEY = 'macos.fs.v6';

const stamp = () => Date.now();
const dir = (name, children = []) => ({ type: 'dir', name, children, modified: stamp() });
const file = (name, content = '', kind = 'Plain Text', extra = {}) => ({
  type: 'file',
  name,
  content,
  kind,
  modified: stamp(),
  ...extra,
});

function seed() {
  return dir('Macintosh HD', [
    dir('Applications', [
      file('Safari.app', '', 'Application', { app: 'safari' }),
      file('Messages.app', '', 'Application', { app: 'messages' }),
      file('FaceTime.app', '', 'Application', { app: 'facetime' }),
      file('Notes.app', '', 'Application', { app: 'notes' }),
      file('Calculator.app', '', 'Application', { app: 'calculator' }),
      file('Calendar.app', '', 'Application', { app: 'calendar' }),
      file('Photos.app', '', 'Application', { app: 'photos' }),
      file('App Store.app', '', 'Application', { app: 'appstore' }),
      file('System Settings.app', '', 'Application', { app: 'settings' }),
      dir('Utilities', [file('Terminal.app', '', 'Application', { app: 'terminal' })]),
    ]),
    dir('bin'),
    dir('etc'),
    dir('Library'),
    dir('private'),
    dir('System', [dir('Library')]),
    dir('tmp'),
    dir('usr'),
    dir('Users', [
      dir('MShotts', [
        dir('Desktop', [
          file(
            'Welcome to macOS Toe.txt',
            [
              'Tickle my macOS Toe',
              '',
              'This is a working desktop. Everything here lives in a real',
              'file system that you can browse, rename, move and organize.',
              '',
              'Try this:',
              '  - Right-click the desktop to create a folder or a file',
              '  - Drag icons anywhere you like, they stay where you put them',
              '  - Double-click a folder to open it in Finder',
              '  - Drag a file onto a folder in the Finder sidebar to move it',
              '  - Open System Settings to change the look of the whole Mac',
            ].join('\n'),
          ),
          file('Screenshot 2026-11-13.png', '', 'PNG Image'),
        ]),
        dir('Documents', [
          dir('Projects', [
            file(
              'macOS Toe.md',
              [
                'macOS Toe',
                'macOS Toe',
              ].join('\n'),
              'Markdown',
            ),
          ]),
          file(
            'Sprint Notes.txt',
            [
              'Sprint notes',
              '',
              '- Polish the dock icons',
              '- Ship Messages and FaceTime',
              '- Terminal: real commands',
              '- Finder: real folders',
            ].join('\n'),
          ),
          file(
            'Reading List.txt',
            [
              'Reading list',
              '',
              '1. The Design of Everyday Things',
              '2. macOS Human Interface Guidelines',
              '3. The Art of the Interface',
            ].join('\n'),
          ),
          file('Invoice 2026.pdf', '', 'PDF Document'),
        ]),
        dir('Downloads', [
          file('Sequoia Wallpaper.heic', '', 'HEIC Image'),
          file('Safari 18.dmg', '', 'Disk Image'),
        ]),
        dir('Library'),
        dir('Movies'),
        dir('Music'),
        dir('Pictures', [file('Toe.jpg', '', 'JPEG Image')]),
        dir('Public', [dir('Drop Box')]),
        dir('.Trash'),
      ]),
    ]),
    dir('var'),
    dir('Volumes'),
  ]);
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* fall through to a fresh tree */
  }
  return seed();
}

function withAppBundles(root) {
  const applications = nodeAt('/Applications', root);
  if (!applications || applications.type !== 'dir') return root;
  [
    ['Calculator.app', 'calculator'],
    ['Calendar.app', 'calendar'],
    ['Photos.app', 'photos'],
    ['App Store.app', 'appstore'],
    ['Reminders.app', 'reminders'],
    ['Maps.app', 'maps'],
    ['Shortcuts.app', 'shortcuts'],
    ['Xcode.app', 'xcode'],
    ['Apple Developer.app', 'developer'],
    ['iPhone Mirroring.app', 'phone'],
  ].forEach(([name, id]) => {
    if (!applications.children.some((child) => child.name === name)) {
      applications.children.push(file(name, '', 'Application', { app: id }));
    }
  });
  return root;
}

let tree = typeof localStorage === 'undefined' ? seed() : withAppBundles(load());
const listeners = new Set();

function write(next) {
  tree = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage full: keep the in-memory tree */
  }
  listeners.forEach((listener) => listener());
}

export function getTree() {
  return tree;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function resetFs() {
  write(seed());
}

/* ------------------------------- paths ------------------------------- */

export function joinPath(parent, name) {
  return parent === '/' ? `/${name}` : `${parent}/${name}`;
}

export function parentPath(path) {
  if (!path || path === '/') return null;
  const index = path.lastIndexOf('/');
  return index <= 0 ? '/' : path.slice(0, index);
}

export function baseName(path) {
  if (!path || path === '/') return 'Macintosh HD';
  return path.slice(path.lastIndexOf('/') + 1);
}

export function extOf(name = '') {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

export function prettyPath(path) {
  if (path === HOME) return '~';
  if (path && path.startsWith(`${HOME}/`)) return `~${path.slice(HOME.length)}`;
  return path;
}

export function normalize(path) {
  const stack = [];
  String(path)
    .split('/')
    .forEach((part) => {
      if (!part || part === '.') return;
      if (part === '..') stack.pop();
      else stack.push(part);
    });
  return `/${stack.join('/')}`;
}

export function resolvePath(cwd, target = '.') {
  if (!target) return cwd;
  if (target === '~') return HOME;
  if (target.startsWith('~/')) return normalize(`${HOME}/${target.slice(2)}`);
  if (target.startsWith('/')) return normalize(target);
  return normalize(`${cwd}/${target}`);
}

/* ------------------------------- reads ------------------------------- */

export function nodeAt(path, root = getTree()) {
  if (!path || path === '/') return root;
  const parts = String(path).split('/').filter(Boolean);
  let node = root;
  for (const part of parts) {
    if (!node || node.type !== 'dir') return null;
    node = node.children.find((child) => child.name === part);
    if (!node) return null;
  }
  return node;
}

export function childrenAt(path, root = getTree()) {
  const node = nodeAt(path, root);
  if (!node || node.type !== 'dir') return [];
  return node.children
    .slice()
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });
}

export function listDir(path, root = getTree()) {
  return childrenAt(path, root).map((child) => child.name);
}

export function readFileContent(path, root = getTree()) {
  const node = nodeAt(path, root);
  if (!node || node.type !== 'file') return null;
  return node.content || '';
}

export function isDescendant(parent, candidate) {
  return candidate === parent || candidate.startsWith(`${parent}/`);
}

function uniqueName(dirNode, wanted) {
  const name = (wanted || 'untitled').trim() || 'untitled';
  const taken = new Set(dirNode.children.map((child) => child.name));
  if (!taken.has(name)) return name;
  const dot = name.lastIndexOf('.');
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : '';
  let index = 2;
  while (taken.has(`${stem} ${index}${ext}`)) index += 1;
  return `${stem} ${index}${ext}`;
}

/* ------------------------------ mutations ---------------------------- */

function mutate(updater) {
  const next = structuredClone(tree);
  const result = updater(next);
  write(next);
  return result;
}

export function createFolder(dirPath, name = 'untitled folder') {
  return mutate((root) => {
    const target = nodeAt(dirPath, root);
    if (!target || target.type !== 'dir') return null;
    const node = dir(uniqueName(target, name));
    target.children.push(node);
    target.modified = stamp();
    return joinPath(dirPath, node.name);
  });
}

export function createFile(dirPath, name = 'untitled.txt', content = '', kind = 'Plain Text') {
  return mutate((root) => {
    const target = nodeAt(dirPath, root);
    if (!target || target.type !== 'dir') return null;
    const node = file(uniqueName(target, name), content, kind);
    target.children.push(node);
    target.modified = stamp();
    return joinPath(dirPath, node.name);
  });
}

export function writeFileContent(path, content) {
  mutate((root) => {
    const node = nodeAt(path, root);
    if (!node || node.type !== 'file') return;
    node.content = content;
    node.modified = stamp();
  });
}

export function renameNode(path, newName) {
  const trimmed = String(newName || '').trim();
  if (!trimmed || trimmed.includes('/')) return false;
  return mutate((root) => {
    const parent = nodeAt(parentPath(path), root);
    const node = nodeAt(path, root);
    if (!parent || !node || node === root) return false;
    const clash = parent.children.some(
      (child) => child !== node && child.name.toLowerCase() === trimmed.toLowerCase(),
    );
    node.name = clash ? uniqueName(parent, trimmed) : trimmed;
    parent.modified = stamp();
    return true;
  });
}

export function moveNode(path, destDirPath) {
  if (!destDirPath || isDescendant(path, destDirPath)) return false;
  return mutate((root) => {
    const sourceParent = nodeAt(parentPath(path), root);
    const dest = nodeAt(destDirPath, root);
    if (!sourceParent || !dest || dest.type !== 'dir') return false;
    if (sourceParent === dest) return false;
    const index = sourceParent.children.findIndex((child) => child.name === baseName(path));
    if (index < 0) return false;
    const [node] = sourceParent.children.splice(index, 1);
    node.name = uniqueName(dest, node.name);
    node.modified = stamp();
    dest.children.push(node);
    dest.modified = stamp();
    return true;
  });
}

export function trashNode(path) {
  if (!path || path === '/' || path === HOME) return false;
  const node = nodeAt(path);
  if (!node) return false;
  const original = path;
  return mutate((root) => {
    const sourceParent = nodeAt(parentPath(path), root);
    const trash = nodeAt(TRASH_DIR, root);
    if (!sourceParent || !trash) return false;
    const index = sourceParent.children.findIndex((child) => child.name === baseName(path));
    if (index < 0) return false;
    const [item] = sourceParent.children.splice(index, 1);
    item.name = uniqueName(trash, item.name);
    item.trashOf = original;
    item.modified = stamp();
    trash.children.push(item);
    return true;
  });
}

export function restoreNode(path) {
  return mutate((root) => {
    const trash = nodeAt(TRASH_DIR, root);
    const item = nodeAt(path, root);
    if (!trash || !item) return false;
    const home = item.trashOf ? parentPath(item.trashOf) : HOME;
    const dest = nodeAt(home, root) || nodeAt(HOME, root);
    const index = trash.children.findIndex((child) => child.name === baseName(path));
    if (index < 0 || !dest) return false;
    const [node] = trash.children.splice(index, 1);
    node.name = uniqueName(dest, node.name);
    delete node.trashOf;
    dest.children.push(node);
    return true;
  });
}

export function deleteNode(path) {
  return mutate((root) => {
    const parent = nodeAt(parentPath(path), root);
    if (!parent) return false;
    const index = parent.children.findIndex((child) => child.name === baseName(path));
    if (index < 0) return false;
    parent.children.splice(index, 1);
    return true;
  });
}

export function emptyTrash() {
  return mutate((root) => {
    const trash = nodeAt(TRASH_DIR, root);
    if (!trash) return false;
    trash.children = [];
    return true;
  });
}

export function duplicateNode(path) {
  return mutate((root) => {
    const parent = nodeAt(parentPath(path), root);
    const node = nodeAt(path, root);
    if (!parent || !node) return null;
    const copy = structuredClone(node);
    copy.name = uniqueName(parent, node.name);
    copy.modified = stamp();
    parent.children.push(copy);
    return joinPath(parentPath(path), copy.name);
  });
}

export function collectFiles(rootPath = HOME) {
  const out = [];
  const walk = (path) => {
    childrenAt(path).forEach((child) => {
      const childPath = joinPath(path, child.name);
      if (child.name.startsWith('.')) return;
      if (child.type === 'dir') walk(childPath);
      else out.push({ path: childPath, node: child });
    });
  };
  walk(rootPath);
  return out;
}
