export type Project = { name: string; kind: string; video?: string; film?: string; image?: string; page?: string; ratio: number }

// Rows of the work wall. ratio = width / height, so every tile in a row comes out the same height.
export const wall: Project[][] = [
  [
    { name: 'Bosnak Welding', kind: 'Interview film, with Banditos', video: 'bosnak', ratio: 16 / 9 },
    { name: 'Silverline Trailer Sales', kind: 'Monthly video and photos', video: 'silverline', ratio: 9 / 16 },
  ],
  [
    { name: 'All Things Cedar', kind: 'Product and lifestyle shoot', video: 'cedar', ratio: 16 / 9 },
    { name: 'Genica Custom Builders', kind: 'Client testimonial and home tour', video: 'genica', ratio: 16 / 9 },
  ],
  [
    { name: 'KB Heating & Air Conditioning', kind: 'Disney+ commercial', video: 'kb', film: 'kb-full', page: '/work/kb-heating', ratio: 16 / 9 },
  ],
  [
    { name: 'HALO Gala 2026', kind: 'Event photos', image: 'halo-gala', ratio: 5 / 4 },
    { name: 'YWCA Gala 2026', kind: 'Event film and photos', video: 'ywca', ratio: 16 / 9 },
  ],
  [
    { name: 'Slow Your Roll Golf Tournament', kind: 'Event video and photos', video: 'slow-your-roll', ratio: 16 / 9 },
    { name: 'Taro Noodle House', kind: 'Food photos', image: 'taro-noodle-house', ratio: 5 / 4 },
  ],
  [
    { name: 'BMO Centre, Calgary', kind: 'Our own creative shoot', image: 'bmo-centre', ratio: 5 / 4 },
    { name: 'Silverside Industries', kind: 'Interview film, with Banditos', video: 'silverside', ratio: 16 / 9 },
  ],
  [
    { name: 'AirTech Heating & Air Conditioning', kind: '"Feel the Love" commercial', video: 'airtech', ratio: 16 / 9 },
    { name: 'Game Con Canada', kind: 'Event photos', image: 'game-con-canada', ratio: 2 },
  ],
]

// Whose job each shot of public/video/hero.mp4 is, in order. Every shot is the same length.
export const heroShots = [
  'Bosnak Welding', 'All Things Cedar', 'YWCA Gala', 'Silverside Industries', 'Slow Your Roll', 'Genica Custom Builders',
  'Bosnak Welding', 'All Things Cedar', 'YWCA Gala', 'Silverside Industries', 'Slow Your Roll', 'Genica Custom Builders',
]
