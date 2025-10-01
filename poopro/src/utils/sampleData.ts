/**
 * PooPro - Sample Data Generator
 * Creates realistic demo data for Matthew and Ozzie
 */

import type { PoopEntry } from '../types';
import { PoopColor, LocationType } from '../types';
import { generateId, getTimeOfDay } from './helpers';

const colors: PoopColor[] = [
  PoopColor.BROWN,
  PoopColor.LIGHT_BROWN,
  PoopColor.DARK_BROWN,
  PoopColor.YELLOWISH,
  PoopColor.GREENISH,
];

const locations: LocationType[] = [
  LocationType.HOME,
  LocationType.WORK,
  LocationType.PUBLIC,
  LocationType.OUTDOOR,
];

/**
 * Generate random number between min and max
 */
const randomBetween = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Generate random item from array
 */
const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Generate a random date within the last N days
 */
const randomDate = (daysAgo: number): Date => {
  const now = new Date();
  const pastDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  const randomTime = pastDate.getTime() + Math.random() * (now.getTime() - pastDate.getTime());
  return new Date(randomTime);
};

/**
 * Generate a single poop entry
 */
export const generatePoopEntry = (
  userId: string,
  daysAgo: number = 30,
  isHuman: boolean = true
): PoopEntry => {
  const timestamp = randomDate(daysAgo);
  const bristolScale = isHuman
    ? randomItem([3, 4, 4, 4, 5]) // Humans mostly normal
    : randomItem([2, 3, 4, 5, 6]); // Dogs more variation
  
  const weight = isHuman
    ? randomBetween(3, 12) // oz
    : randomBetween(1, 6); // oz (dogs poop less)
  
  const entry: PoopEntry = {
    id: generateId(),
    userId,
    timestamp,
    bristolScale,
    color: randomItem(colors),
    weight,
    size: {
      length: isHuman ? randomBetween(4, 8) : randomBetween(2, 5), // inches
      diameter: isHuman ? randomBetween(1, 2) : 1, // inches
      volume: weight * 1.5, // estimated
    },
    smell: {
      intensity: randomBetween(1, 10),
      description: randomItem(['Normal', 'Mild', 'Strong', 'Pungent', 'Foul']),
    },
    consistency: randomItem(['Firm', 'Soft', 'Hard', 'Loose', 'Normal']),
    duration: randomBetween(30, 300), // seconds
    location: isHuman ? randomItem(locations) : randomItem([LocationType.HOME, LocationType.OUTDOOR]),
    timeOfDay: getTimeOfDay(timestamp),
    notes: Math.random() > 0.7 ? randomItem([
      'Felt great!',
      'Quick and easy',
      'Had to push a bit',
      'Very satisfying',
      'After morning coffee',
      'Post-workout',
      'After big meal',
    ]) : undefined,
    tags: Math.random() > 0.5 ? [
      randomItem(['morning', 'evening', 'urgent', 'routine', 'travel'])
    ] : undefined,
    healthIndicators: {
      bloodPresent: false,
      mucusPresent: Math.random() > 0.95,
      undigestedFood: Math.random() > 0.9,
      painLevel: Math.random() > 0.9 ? randomBetween(1, 3) : undefined,
      urgencyLevel: randomBetween(1, 10),
      completeness: randomBetween(7, 10),
      straining: bristolScale <= 2,
    },
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  return entry;
};

/**
 * Generate multiple poop entries for a user
 */
export const generatePoopEntries = (
  userId: string,
  count: number,
  daysAgo: number = 90,
  isHuman: boolean = true
): PoopEntry[] => {
  const entries: PoopEntry[] = [];
  
  for (let i = 0; i < count; i++) {
    entries.push(generatePoopEntry(userId, daysAgo, isHuman));
  }
  
  // Sort by timestamp descending
  return entries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

/**
 * Generate sample data for both Matthew and Ozzie
 */
export const generateSampleData = (): {
  matthewEntries: PoopEntry[];
  ozzieEntries: PoopEntry[];
} => {
  // Matthew: 1-2 poops per day for 90 days = ~90-180 entries
  const matthewEntries = generatePoopEntries('matthew-klose', 120, 90, true);
  
  // Ozzie: 2-3 poops per day for 90 days = ~180-270 entries
  const ozzieEntries = generatePoopEntries('ozzie-klose', 200, 90, false);
  
  return {
    matthewEntries,
    ozzieEntries,
  };
};
