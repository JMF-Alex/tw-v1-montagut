export const festival = {
  name: 'Neon Pulse Festival',
  tagline: 'Three days of music under the lights',
  location: 'Valencia, Spain',
  dates: 'July 17 - 19, 2027',
  startDate: '2027-07-17T18:00:00',
}

export const artists = [
  { id: 1, name: 'Luna Vega', genre: 'Electropop', headliner: true },
  { id: 2, name: 'The Midnight Riders', genre: 'Indie Rock', headliner: true },
  { id: 3, name: 'DJ Solaris', genre: 'House', headliner: true },
  { id: 4, name: 'Echo Bloom', genre: 'Dream Pop', headliner: false },
  { id: 5, name: 'Basskings', genre: 'Drum & Bass', headliner: false },
  { id: 6, name: 'Marta Ruiz', genre: 'Folk', headliner: false },
  { id: 7, name: 'Static Hearts', genre: 'Synthwave', headliner: false },
  { id: 8, name: 'Kaia', genre: 'R&B', headliner: false },
]

export const schedule = [
  {
    day: 'Friday',
    date: 'July 17',
    events: [
      { time: '18:00', artist: 'Marta Ruiz', stage: 'Sunset Stage' },
      { time: '20:00', artist: 'Echo Bloom', stage: 'Main Stage' },
      { time: '22:30', artist: 'Luna Vega', stage: 'Main Stage' },
    ],
  },
  {
    day: 'Saturday',
    date: 'July 18',
    events: [
      { time: '17:00', artist: 'Kaia', stage: 'Sunset Stage' },
      { time: '20:30', artist: 'The Midnight Riders', stage: 'Main Stage' },
      { time: '23:00', artist: 'Static Hearts', stage: 'Neon Tent' },
    ],
  },
  {
    day: 'Sunday',
    date: 'July 19',
    events: [
      { time: '16:00', artist: 'Basskings', stage: 'Neon Tent' },
      { time: '19:00', artist: 'DJ Solaris', stage: 'Main Stage' },
      { time: '22:00', artist: 'Luna Vega', stage: 'Closing Show' },
    ],
  },
]

export const tickets = [
  {
    id: 'general',
    name: 'General',
    price: 89,
    recommended: false,
    perks: ['3-day access', 'All stages', 'Free water refills'],
  },
  {
    id: 'vip',
    name: 'VIP',
    price: 189,
    recommended: true,
    perks: ['3-day access', 'VIP area and bar', 'Fast-track entry', 'Free festival poster'],
  },
  {
    id: 'backstage',
    name: 'Backstage',
    price: 349,
    recommended: false,
    perks: ['3-day access', 'Backstage tour', 'Meet the artists', 'Premium lounge'],
  },
]

export const socials = [
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'X', url: 'https://x.com' },
  { name: 'YouTube', url: 'https://youtube.com' },
  { name: 'TikTok', url: 'https://tiktok.com' },
]
