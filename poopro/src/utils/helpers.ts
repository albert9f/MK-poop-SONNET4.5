/**
 * PooPro - Utility Functions
 */

import type {
  PoopEntry,
  BristolScale,
  PoopColor,
  AggregatedStats,
  LocationType,
  TimeOfDay,
  BristolDistribution,
  ColorDistribution,
} from '../types';
import { format, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format date for display
 */
export const formatDate = (date: Date, formatStr: string = 'MMM d, yyyy'): string => {
  return format(date, formatStr);
};

/**
 * Format time for display
 */
export const formatTime = (date: Date): string => {
  return format(date, 'h:mm a');
};

/**
 * Format duration in seconds to readable string
 */
export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
};

/**
 * Get Bristol Scale description
 */
export const getBristolDescription = (scale: BristolScale): string => {
  const descriptions = {
    [1]: 'Separate hard lumps, like nuts (hard to pass)',
    [2]: 'Sausage-shaped but lumpy',
    [3]: 'Like a sausage but with cracks on surface',
    [4]: 'Like a sausage or snake, smooth and soft',
    [5]: 'Soft blobs with clear-cut edges',
    [6]: 'Fluffy pieces with ragged edges, mushy',
    [7]: 'Watery, no solid pieces, entirely liquid',
  };
  return descriptions[scale] || 'Unknown';
};

/**
 * Get Bristol Scale health status
 */
export const getBristolHealthStatus = (scale: BristolScale): {
  status: 'ideal' | 'normal' | 'concern' | 'alert';
  message: string;
} => {
  if (scale === 4) {
    return { status: 'ideal', message: 'Ideal consistency' };
  }
  if (scale === 3 || scale === 5) {
    return { status: 'normal', message: 'Normal range' };
  }
  if (scale === 2 || scale === 6) {
    return { status: 'concern', message: 'Monitor if persistent' };
  }
  return { status: 'alert', message: 'Consider consulting healthcare provider' };
};

/**
 * Get color description
 */
export const getColorDescription = (color: PoopColor): string => {
  const descriptions: Record<PoopColor, string> = {
    'brown': 'Normal brown',
    'light-brown': 'Light brown',
    'dark-brown': 'Dark brown',
    'yellowish': 'Yellowish (may indicate fat malabsorption)',
    'greenish': 'Greenish (rapid transit or diet)',
    'black': 'Black (may indicate bleeding - seek medical advice)',
    'red': 'Red (may indicate lower GI bleeding)',
    'orange': 'Orange (food coloring or supplements)',
    'gray': 'Gray (may indicate liver or bile duct issues)',
  };
  return descriptions[color] || 'Unknown';
};

/**
 * Get time of day from timestamp
 */
export const getTimeOfDay = (date: Date): TimeOfDay => {
  const hour = date.getHours();
  if (hour >= 5 && hour < 8) return 'early-morning' as TimeOfDay;
  if (hour >= 8 && hour < 12) return 'morning' as TimeOfDay;
  if (hour >= 12 && hour < 17) return 'afternoon' as TimeOfDay;
  if (hour >= 17 && hour < 21) return 'evening' as TimeOfDay;
  return 'night' as TimeOfDay;
};

/**
 * Calculate aggregated statistics for a set of entries
 */
export const calculateAggregatedStats = (
  entries: PoopEntry[]
): AggregatedStats => {
  if (entries.length === 0) {
    return {
      totalPoops: 0,
      averagePerDay: 0,
      mostCommonBristol: 4,
      mostCommonColor: 'brown' as PoopColor,
      averageWeight: 0,
      averageSize: { length: 0, diameter: 0, volume: 0 },
      averageSmell: 0,
      averageDuration: 0,
      favoriteLocation: 'home' as LocationType,
      mostProductiveTimeOfDay: 'morning' as TimeOfDay,
      healthScore: 0,
      streaks: { currentStreak: 0, longestStreak: 0 },
    };
  }

  const totalPoops = entries.length;
  
  // Calculate date range
  const dates = entries.map((e) => e.timestamp).sort((a, b) => a.getTime() - b.getTime());
  const firstDate = dates[0];
  const lastDateInRange = dates[dates.length - 1];
  const daysDiff = Math.max(1, Math.ceil((lastDateInRange.getTime() - firstDate.getTime()) / (1000 * 60 * 60 * 24)));
  const averagePerDay = totalPoops / daysDiff;

  // Most common Bristol scale
  const bristolCounts: Record<number, number> = {};
  entries.forEach((e) => {
    bristolCounts[e.bristolScale] = (bristolCounts[e.bristolScale] || 0) + 1;
  });
  const mostCommonBristol = Number(
    Object.entries(bristolCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 4
  ) as BristolScale;

  // Most common color
  const colorCounts: Record<string, number> = {};
  entries.forEach((e) => {
    colorCounts[e.color] = (colorCounts[e.color] || 0) + 1;
  });
  const mostCommonColor = Object.entries(colorCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as PoopColor || 'brown' as PoopColor;

  // Average weight
  const weights = entries.filter((e) => e.weight).map((e) => e.weight!);
  const averageWeight = weights.length > 0 ? weights.reduce((a, b) => a + b, 0) / weights.length : 0;

  // Average size
  const lengths = entries.filter((e) => e.size.length).map((e) => e.size.length!);
  const diameters = entries.filter((e) => e.size.diameter).map((e) => e.size.diameter!);
  const volumes = entries.filter((e) => e.size.volume).map((e) => e.size.volume!);
  
  const averageSize = {
    length: lengths.length > 0 ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0,
    diameter: diameters.length > 0 ? diameters.reduce((a, b) => a + b, 0) / diameters.length : 0,
    volume: volumes.length > 0 ? volumes.reduce((a, b) => a + b, 0) / volumes.length : 0,
  };

  // Average smell
  const averageSmell = entries.reduce((a, b) => a + b.smell.intensity, 0) / totalPoops;

  // Average duration
  const averageDuration = entries.reduce((a, b) => a + b.duration, 0) / totalPoops;

  // Favorite location
  const locationCounts: Record<string, number> = {};
  entries.forEach((e) => {
    locationCounts[e.location] = (locationCounts[e.location] || 0) + 1;
  });
  const favoriteLocation = Object.entries(locationCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as LocationType || 'home' as LocationType;

  // Most productive time of day
  const timeCounts: Record<string, number> = {};
  entries.forEach((e) => {
    timeCounts[e.timeOfDay] = (timeCounts[e.timeOfDay] || 0) + 1;
  });
  const mostProductiveTimeOfDay = Object.entries(timeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as TimeOfDay || 'morning' as TimeOfDay;

  // Health score (0-100)
  const idealBristolCount = entries.filter((e) => e.bristolScale === 4).length;
  const normalBristolCount = entries.filter((e) => [3, 4, 5].includes(e.bristolScale)).length;
  const healthScore = Math.round((normalBristolCount / totalPoops) * 70 + (idealBristolCount / totalPoops) * 30);

  // Streaks
  const sortedEntries = [...entries].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate: Date | null = null;

  sortedEntries.forEach((entry) => {
    const entryDate = startOfDay(entry.timestamp);
    if (prevDate) {
      const dayDiff = Math.round((entryDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
      if (dayDiff <= 1) {
        tempStreak += 1;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    } else {
      tempStreak = 1;
    }
    prevDate = entryDate;
  });
  longestStreak = Math.max(longestStreak, tempStreak);
  currentStreak = tempStreak;

  return {
    totalPoops,
    averagePerDay,
    mostCommonBristol,
    mostCommonColor,
    averageWeight,
    averageSize,
    averageSmell,
    averageDuration,
    favoriteLocation,
    mostProductiveTimeOfDay,
    healthScore,
    streaks: { currentStreak, longestStreak },
  };
};

/**
 * Get Bristol Scale distribution
 */
export const getBristolDistribution = (entries: PoopEntry[]): BristolDistribution[] => {
  const counts: Record<number, number> = {};
  entries.forEach((e) => {
    counts[e.bristolScale] = (counts[e.bristolScale] || 0) + 1;
  });

  const total = entries.length;
  return Object.entries(counts).map(([type, count]) => ({
    type: Number(type) as BristolScale,
    count,
    percentage: (count / total) * 100,
  }));
};

/**
 * Get color distribution
 */
export const getColorDistribution = (entries: PoopEntry[]): ColorDistribution[] => {
  const counts: Record<string, number> = {};
  entries.forEach((e) => {
    counts[e.color] = (counts[e.color] || 0) + 1;
  });

  const total = entries.length;
  return Object.entries(counts).map(([color, count]) => ({
    color: color as PoopColor,
    count,
    percentage: (count / total) * 100,
  }));
};

/**
 * Convert weight between units
 */
export const convertWeight = (weight: number, from: 'oz' | 'g', to: 'oz' | 'g'): number => {
  if (from === to) return weight;
  if (from === 'oz' && to === 'g') return weight * 28.3495;
  if (from === 'g' && to === 'oz') return weight / 28.3495;
  return weight;
};

/**
 * Convert length between units
 */
export const convertLength = (length: number, from: 'in' | 'cm', to: 'in' | 'cm'): number => {
  if (from === to) return length;
  if (from === 'in' && to === 'cm') return length * 2.54;
  if (from === 'cm' && to === 'in') return length / 2.54;
  return length;
};

/**
 * Get date range presets
 */
export const getDateRangePreset = (preset: string): { start: Date; end: Date } => {
  const now = new Date();
  
  switch (preset) {
    case 'today':
      return { start: startOfDay(now), end: endOfDay(now) };
    case 'yesterday':
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      return { start: startOfDay(yesterday), end: endOfDay(yesterday) };
    case 'this-week':
      return { start: startOfWeek(now), end: endOfWeek(now) };
    case 'last-week':
      const lastWeek = new Date(now);
      lastWeek.setDate(lastWeek.getDate() - 7);
      return { start: startOfWeek(lastWeek), end: endOfWeek(lastWeek) };
    case 'this-month':
      return { start: startOfMonth(now), end: endOfMonth(now) };
    case 'last-month':
      const lastMonth = new Date(now);
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      return { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) };
    case 'last-7-days':
      const sevenDaysAgo = new Date(now);
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      return { start: startOfDay(sevenDaysAgo), end: endOfDay(now) };
    case 'last-30-days':
      const thirtyDaysAgo = new Date(now);
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return { start: startOfDay(thirtyDaysAgo), end: endOfDay(now) };
    default:
      return { start: startOfDay(now), end: endOfDay(now) };
  }
};
