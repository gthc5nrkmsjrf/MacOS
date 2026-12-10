const SEQUOIA_URL =
  'https://media.base44.com/images/public/6af71a91ca578f0b613da8fa/41fde7601_generated_image.png';

export const WALLPAPERS = [
  {
    id: 'tahoe',
    name: 'Tahoe',
    family: 'Dynamic Desktop',
    style: {
      backgroundImage:
        'radial-gradient(120% 100% at 12% 0%, #8FDCFF 0%, transparent 52%), radial-gradient(90% 80% at 88% 6%, #C0AEFF 0%, transparent 58%), radial-gradient(140% 120% at 50% 100%, #0B2A5B 0%, #123A72 32%, #071A3A 68%, #040B1C 100%)',
    },
  },
  {
    id: 'sequoia',
    name: 'Sequoia',
    family: 'Dynamic Desktop',
    style: {
      backgroundImage: `url("${SEQUOIA_URL}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
  },
  {
    id: 'graphite',
    name: 'Graphite',
    family: 'Dark',
    style: {
      backgroundImage:
        'radial-gradient(120% 90% at 22% 8%, #5b6270 0%, #2a2f38 44%, #101216 100%), radial-gradient(80% 60% at 82% 92%, #414d5c 0%, transparent 62%)',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    family: 'Dynamic Desktop',
    style: {
      backgroundImage:
        'linear-gradient(200deg, #ffbe8a 0%, #f4785f 32%, #c25a94 64%, #4b3f8f 100%)',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    family: 'Dynamic Desktop',
    style: {
      backgroundImage:
        'radial-gradient(110% 80% at 18% 12%, #8fd6ff 0%, #2b7fd4 38%, #0b3f86 72%, #061a3a 100%)',
    },
  },
  {
    id: 'forest',
    name: 'Forest',
    family: 'Dark',
    style: {
      backgroundImage:
        'radial-gradient(100% 80% at 24% 18%, #6fae8a 0%, #2c6b53 40%, #123328 78%, #071510 100%)',
    },
  },
  {
    id: 'sequoia-night',
    name: 'Sequoia Night',
    family: 'Dark',
    style: {
      backgroundImage:
        'radial-gradient(120% 90% at 70% 6%, #3b2b6b 0%, #241a45 42%, #0c0a1c 100%), radial-gradient(70% 50% at 20% 88%, #1d4d63 0%, transparent 60%)',
    },
  },
];

export function getWallpaper(id) {
  return WALLPAPERS.find((wallpaper) => wallpaper.id === id) || WALLPAPERS[0];
}
