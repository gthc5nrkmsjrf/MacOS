import { createFile, createFolder, listDir, nodeAt, readFileContent, resolvePath, trashNode } from './fs';

export const OPENABLE = [
  'safari',
  'finder',
  'messages',
  'facetime',
  'notes',
  'terminal',
  'settings',
  'about',
  'trash',
];

const HELP = [
  'Available commands:',
  '  help              show this message',
  '  ls [path]         list a folder',
  '  cd <path>         change directory',
  '  pwd               print the working directory',
  '  cat <file>        print a file',
  '  mkdir <name>      create a folder',
  '  touch <name>      create an empty file',
  '  rm <path>         move an item to the Trash',
  '  open <app>        open an app (safari, finder, messages, facetime, notes, terminal)',
  '  echo <text>       print text',
  '  date              print the date and time',
  '  whoami            print the current user',
  '  uname [-a]        print system information',
  '  uptime            how long this Mac has been up',
  '  history           show recent commands',
  '  neofetch          system information',
  '  clear             clear the screen',
  '  exit              close this window',
];

const NEOFETCH = [
  '                     .:o.         sequoia@macbook',
  '                   .:ooo.         ----------------',
  '                  .:ooooo.        OS: macOS Sequoia 15.6',
  '                 .:ooooooo.       Host: MacBook Pro (14-inch, 2024)',
  '                .:ooooooooo.      Kernel: Darwin 24.6.0',
  '               .:ooooooooooo.     Shell: zsh 5.9',
  '              .:ooooooooooooo.    Desktop: Aqua',
  '             .:ooooooooooooooo.   Terminal: Terminal.app',
  '            .:ooooooooooooooooo.  CPU: Apple M4 Pro (14-core)',
  '           .:ooooooooooooooooooo. Memory: 24 GB',
  '                                 Disk: 512 GB SSD',
];

const UPTIME_FROM = Date.now();

function formatUptime() {
  const minutes = Math.floor((Date.now() - UPTIME_FROM) / 60000);
  if (minutes < 1) return 'up less than a minute';
  if (minutes < 60) return `up ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  return `up ${hours} hr ${minutes % 60} min`;
}

function notFound(name) {
  return [`zsh: command not found: ${name}`];
}

export function executeCommand(raw, { cwd, history, onOpenApp, onClose }) {
  const command = raw.trim();
  if (!command) return { lines: [], cwd };
  const [name, ...args] = command.split(/\s+/);

  switch (name) {
    case 'clear':
      return { clear: true, cwd };

    case 'help':
    case 'man':
      return { lines: name === 'man' ? [`No manual entry for ${args[0] || 'help'}`] : HELP, cwd };

    case 'ls': {
      const flags = args.filter((arg) => arg.startsWith('-'));
      const targetArg = args.find((arg) => !arg.startsWith('-')) || '.';
      const target = resolvePath(cwd, targetArg);
      const type = nodeAt(target)?.type;
      if (!type) return { lines: [`ls: ${targetArg}: No such file or directory`], cwd };
      if (type === 'file') return { lines: [targetArg.split('/').pop()], cwd };
      const entries = listDir(target) || [];
      if (!entries.length) return { lines: [], cwd };
      const showHidden = flags.includes('-a') || flags.includes('-la');
      const visible = showHidden ? entries : entries.filter((entry) => !entry.startsWith('.'));
      const dirs = visible.filter((entry) => nodeAt(`${target}/${entry}`)?.type === 'dir');
      const files = visible.filter((entry) => nodeAt(`${target}/${entry}`)?.type !== 'dir');
      if (flags.includes('-l') || flags.includes('-la')) {
        return {
          lines: [
            'total 24',
            ...dirs.map((entry) => `drwxr-xr-x   4 sequoia  staff   128 Nov 13 09:02 ${entry}`),
            ...files.map((entry) => `-rw-r--r--   1 sequoia  staff  2048 Nov 13 09:02 ${entry}`),
          ],
          cwd,
        };
      }
      return { lines: [[...dirs, ...files].join('   ')], cwd };
    }

    case 'cd': {
      const targetArg = args[0] || '~';
      if (targetArg === '-') return { lines: ['cd: no previous directory'], cwd };
      const target = resolvePath(cwd, targetArg);
      const type = nodeAt(target)?.type;
      if (type === 'file') return { lines: [`cd: not a directory: ${targetArg}`], cwd };
      if (type !== 'dir') return { lines: [`cd: no such file or directory: ${targetArg}`], cwd };
      return { lines: [], cwd: target };
    }

    case 'pwd':
      return { lines: [cwd], cwd };

    case 'cat': {
      if (!args[0]) return { lines: ['usage: cat <file>'], cwd };
      const target = resolvePath(cwd, args[0]);
      const type = nodeAt(target)?.type;
      if (type === 'dir') return { lines: [`cat: ${args[0]}: Is a directory`], cwd };
      if (!type) return { lines: [`cat: ${args[0]}: No such file or directory`], cwd };
      const content = readFileContent(target);
      return { lines: content ? content.split('\n') : [`cat: ${args[0]}: binary file`], cwd };
    }

    case 'mkdir': {
      if (!args[0]) return { lines: ['usage: mkdir <name>'], cwd };
      createFolder(cwd, args.join(' '));
      return { lines: [], cwd };
    }

    case 'touch': {
      if (!args[0]) return { lines: ['usage: touch <name>'], cwd };
      createFile(cwd, args.join(' '), '', 'Plain Text');
      return { lines: [], cwd };
    }

    case 'rm': {
      const target = args.find((arg) => !arg.startsWith('-'));
      if (!target) return { lines: ['usage: rm <file>'], cwd };
      const path = resolvePath(cwd, target);
      if (!nodeAt(path)) return { lines: [`rm: ${target}: No such file or directory`], cwd };
      trashNode(path);
      return { lines: [], cwd };
    }

    case 'echo':
      return { lines: [args.join(' ')], cwd };

    case 'open': {
      const app = (args[0] || '').toLowerCase().replace(/\.app$/, '');
      if (!app) return { lines: ['usage: open <app>'], cwd };
      if (app === '.' || app === '~') {
        onOpenApp?.('finder');
        return { lines: ['Opening Finder…'], cwd };
      }
      if (!OPENABLE.includes(app)) {
        return { lines: [`open: ${args[0]}: no such application`], cwd };
      }
      onOpenApp?.(app);
      return { lines: [`Opening ${app}…`], cwd };
    }

    case 'date':
      return { lines: [new Date().toString()], cwd };

    case 'whoami':
      return { lines: ['sequoia'], cwd };

    case 'hostname':
      return { lines: ['macbook.local'], cwd };

    case 'uname':
      return {
        lines: [
          args.includes('-a')
            ? 'Darwin macbook.local 24.6.0 Darwin Kernel Version 24.6.0: Fri Oct 10 2025; root:xnu-11215.1.10~2/RELEASE_ARM64_T6031 arm64'
            : 'Darwin',
        ],
        cwd,
      };

    case 'uptime':
      return {
        lines: [`${new Date().toTimeString().slice(0, 8)}  ${formatUptime()}, 1 user, load averages: 1.42 1.28 1.11`],
        cwd,
      };

    case 'history':
      return {
        lines: history.length
          ? history.map((entry, index) => `${String(history.length - index).padStart(4)}  ${entry}`)
          : ['history: empty'],
        cwd,
      };

    case 'neofetch':
      return { lines: NEOFETCH, cwd };

    case 'sudo':
      return {
        lines: ['sequoia is not in the sudoers file. This incident has been reported.'],
        cwd,
      };

    case 'exit':
    case 'logout':
      onClose?.();
      return { lines: ['logout'], cwd };

    default:
      return { lines: notFound(name), cwd };
  }
}
