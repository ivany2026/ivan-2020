
import { Manga } from './types';

export const MOCK_MANGAS: Manga[] = [
  {
    id: '1',
    title: 'Echoes of Eternity',
    author: 'Haruki Sato',
    cover: 'https://picsum.photos/id/101/400/600',
    status: 'Ongoing',
    rating: 4.8,
    genres: ['Action', 'Fantasy', 'Seinen'],
    description: 'In a world where memories are currency, a young orphan discovers a hidden reservoir of ancient forgotten knowledge.',
    chapters: [
      { id: 'c1', number: 1, title: 'The Lost Fragment', pages: Array.from({ length: 12 }, (_, i) => `https://picsum.photos/id/${200 + i}/600/900`) },
      { id: 'c2', number: 2, title: 'Market of Shadows', pages: Array.from({ length: 8 }, (_, i) => `https://picsum.photos/id/${220 + i}/600/900`) }
    ]
  },
  {
    id: '2',
    title: 'Neon Drift',
    author: 'Yuki Tanaka',
    cover: 'https://picsum.photos/id/102/400/600',
    status: 'Completed',
    rating: 4.5,
    genres: ['Sci-Fi', 'Racing', 'Mecha'],
    description: 'Cyberpunk street racing meets intergalactic warfare. Speed is the only law in New Tokyo 2099.',
    chapters: [
      { id: 'c1', number: 1, title: 'Engine Start', pages: Array.from({ length: 10 }, (_, i) => `https://picsum.photos/id/${230 + i}/600/900`) }
    ]
  },
  {
    id: '3',
    title: 'Spirit Bound',
    author: 'Kaito Chen',
    cover: 'https://picsum.photos/id/103/400/600',
    status: 'Ongoing',
    rating: 4.9,
    genres: ['Mystery', 'Horror', 'Supernatural'],
    description: 'Every ghost has a story. Detective Ren is the only one who can listen to their final pleas.',
    chapters: [
      { id: 'c1', number: 1, title: 'The Whisper', pages: Array.from({ length: 15 }, (_, i) => `https://picsum.photos/id/${250 + i}/600/900`) }
    ]
  },
  {
    id: '4',
    title: 'Azure Blade',
    author: 'Hina Mori',
    cover: 'https://picsum.photos/id/104/400/600',
    status: 'Ongoing',
    rating: 4.7,
    genres: ['Adventure', 'Historical', 'Samurai'],
    description: 'The journey of a disgraced samurai seeking redemption across the snowy plains of the north.',
    chapters: [
      { id: 'c1', number: 1, title: 'First Frost', pages: Array.from({ length: 20 }, (_, i) => `https://picsum.photos/id/${270 + i}/600/900`) }
    ]
  }
];
