import type { Country } from './types';

export const COUNTRIES: Country[] = [
  {
    slug: 'zambia',
    name: 'Zambia',
    flag: '🇿🇲',
    summary: 'Our headquarters and primary research hub in Southern Africa.',
    image: {
      src: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1600',
      alt: 'Landscape in Zambia',
    },
    body: [
      'RECS Research is headquartered in Lusaka. From here we coordinate research, data collection and consultancy assignments across all ten provinces.',
    ],
    isHeadquarters: true,
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    flag: '🇰🇪',
    summary: 'East African research operations and data collection services.',
    image: {
      src: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1600',
      alt: 'Landscape in Kenya',
    },
    body: ['We deliver research and data collection in Kenya with experienced local field teams.'],
    isHeadquarters: false,
  },
  {
    slug: 'rwanda',
    name: 'Rwanda',
    flag: '🇷🇼',
    summary: 'Research and consultancy in the heart of East Africa.',
    image: {
      src: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1600',
      alt: 'Hills in Rwanda',
    },
    body: ['We support partners in Rwanda with research, evaluation and technical assistance.'],
    isHeadquarters: false,
  },
  {
    slug: 'zimbabwe',
    name: 'Zimbabwe',
    flag: '🇿🇼',
    summary: 'Southern African research and consulting services.',
    image: {
      src: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600',
      alt: 'Landscape in Zimbabwe',
    },
    body: ['We provide research, data collection and consultancy services in Zimbabwe.'],
    isHeadquarters: false,
  },
];
