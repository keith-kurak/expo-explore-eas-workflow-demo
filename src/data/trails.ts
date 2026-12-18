import type { SFSymbol } from 'expo-symbols';

export type Difficulty = 'Easy' | 'Moderate' | 'Hard';

export type Trail = {
  id: string;
  name: string;
  region: string;
  distanceKm: number;
  elevationM: number;
  durationMin: number;
  difficulty: Difficulty;
  rating: number;
  color: string;
  symbol: SFSymbol;
  summary: string;
  highlights: string[];
};

export const trails: Trail[] = [
  {
    id: 'cedar-falls',
    name: 'Cedar Falls Loop',
    region: 'North Cascades',
    distanceKm: 6.4,
    elevationM: 210,
    durationMin: 120,
    difficulty: 'Easy',
    rating: 4.7,
    color: '#2F7D5B',
    symbol: 'drop.fill',
    summary:
      'A shaded loop through old-growth cedar that ends at a two-tier waterfall. Good in every season.',
    highlights: ['Two-tier waterfall', 'Old-growth cedar grove', 'Picnic tables at the trailhead'],
  },
  {
    id: 'eagle-ridge',
    name: 'Eagle Ridge',
    region: 'Blue Mountains',
    distanceKm: 11.2,
    elevationM: 640,
    durationMin: 270,
    difficulty: 'Hard',
    rating: 4.9,
    color: '#B4532A',
    symbol: 'mountain.2.fill',
    summary:
      'A steady climb to an open ridge with views across three valleys. Start early in summer.',
    highlights: ['360° summit view', 'Wildflower meadows in June', 'Exposed final kilometer'],
  },
  {
    id: 'lakeshore',
    name: 'Lakeshore Path',
    region: 'Silver Lake',
    distanceKm: 4.1,
    elevationM: 40,
    durationMin: 70,
    difficulty: 'Easy',
    rating: 4.3,
    color: '#2D6CB5',
    symbol: 'water.waves',
    summary: 'A flat gravel path along the water. Strollers and dogs on leash are welcome.',
    highlights: ['Swimming beach', 'Bird blind', 'Accessible boardwalk'],
  },
  {
    id: 'pine-hollow',
    name: 'Pine Hollow',
    region: 'Cascade Foothills',
    distanceKm: 8.7,
    elevationM: 380,
    durationMin: 180,
    difficulty: 'Moderate',
    rating: 4.5,
    color: '#5B6B2F',
    symbol: 'tree.fill',
    summary: 'Rolling forest trail with a creek crossing and a quiet campsite halfway.',
    highlights: ['Creek crossing', 'Backcountry campsite', 'Mushrooms in autumn'],
  },
  {
    id: 'sunset-bluff',
    name: 'Sunset Bluff',
    region: 'Coastal Range',
    distanceKm: 5.6,
    elevationM: 290,
    durationMin: 110,
    difficulty: 'Moderate',
    rating: 4.8,
    color: '#8A3F8F',
    symbol: 'sun.horizon.fill',
    summary: 'Short switchbacks to a bluff above the ocean. The best sunset in the region.',
    highlights: ['Ocean overlook', 'Whale sightings in spring', 'Bench at the top'],
  },
];

export const savedTrailIds = ['eagle-ridge', 'sunset-bluff'];

export const featuredTrailId = 'cedar-falls';

export function getTrail(id: string | undefined) {
  return trails.find((trail) => trail.id === id);
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}
