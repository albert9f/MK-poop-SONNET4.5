/**
 * PooPro - TypeScript Type Definitions
 * The world's most advanced poop tracking system
 */

// Bristol Stool Scale (Type 1-7)
export enum BristolScale {
  TYPE_1 = 1, // Separate hard lumps (severe constipation)
  TYPE_2 = 2, // Lumpy and sausage like (mild constipation)
  TYPE_3 = 3, // Sausage with cracks (normal)
  TYPE_4 = 4, // Smooth, soft sausage (ideal)
  TYPE_5 = 5, // Soft blobs with clear edges (lacking fiber)
  TYPE_6 = 6, // Mushy consistency (mild diarrhea)
  TYPE_7 = 7, // Liquid consistency (severe diarrhea)
}

// Poop color variations
export enum PoopColor {
  BROWN = 'brown',
  LIGHT_BROWN = 'light-brown',
  DARK_BROWN = 'dark-brown',
  YELLOWISH = 'yellowish',
  GREENISH = 'greenish',
  BLACK = 'black',
  RED = 'red',
  ORANGE = 'orange',
  GRAY = 'gray',
}

// Location types
export enum LocationType {
  HOME = 'home',
  WORK = 'work',
  PUBLIC = 'public',
  OUTDOOR = 'outdoor',
  VEHICLE = 'vehicle',
  FRIENDS_HOUSE = 'friends-house',
  RESTAURANT = 'restaurant',
  OTHER = 'other',
}

// User types
export enum UserType {
  HUMAN = 'human',
  DOG = 'dog',
}

// Time of day
export enum TimeOfDay {
  EARLY_MORNING = 'early-morning', // 5-8am
  MORNING = 'morning', // 8-12pm
  AFTERNOON = 'afternoon', // 12-5pm
  EVENING = 'evening', // 5-9pm
  NIGHT = 'night', // 9pm-5am
}

// User interface
export interface User {
  id: string;
  name: string;
  type: UserType;
  emoji?: string;
  avatar?: string;
  breed?: string; // For dogs
  age?: number;
  weight?: number; // in lbs
  createdAt: Date;
  preferences?: UserPreferences;
}

// User preferences
export interface UserPreferences {
  units: 'imperial' | 'metric';
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  reminderTime?: string;
  privacyMode: boolean;
}

// Main poop entry
export interface PoopEntry {
  id: string;
  userId: string;
  timestamp: Date;
  bristolScale: BristolScale;
  color: PoopColor;
  weight?: number; // in ounces or grams
  size: {
    length?: number; // in inches or cm
    diameter?: number; // in inches or cm
    volume?: number; // estimated in cubic inches or cm
  };
  smell: {
    intensity: number; // 1-10 scale
    description?: string;
  };
  consistency: string;
  duration: number; // in seconds
  location: LocationType;
  locationDetails?: string;
  timeOfDay: TimeOfDay;
  notes?: string;
  tags?: string[];
  images?: string[]; // base64 or URLs
  healthIndicators?: HealthIndicators;
  createdAt: Date;
  updatedAt: Date;
}

// Health indicators
export interface HealthIndicators {
  bloodPresent: boolean;
  mucusPresent: boolean;
  undigestedFood: boolean;
  painLevel?: number; // 1-10
  urgencyLevel?: number; // 1-10
  completeness?: number; // 1-10 (how complete the BM felt)
  straining?: boolean;
}

// Analytics types
export interface DailyStats {
  date: Date;
  totalPoops: number;
  averageBristol: number;
  mostCommonColor: PoopColor;
  totalWeight: number;
  averageSmell: number;
  averageDuration: number;
  locations: Record<LocationType, number>;
}

export interface WeeklyStats extends DailyStats {
  weekStart: Date;
  weekEnd: Date;
  dailyAverage: number;
  consistency: string;
}

export interface ComparisonStats {
  user1: User;
  user2: User;
  period: DateRange;
  user1Stats: AggregatedStats;
  user2Stats: AggregatedStats;
  differences: StatDifferences;
}

export interface AggregatedStats {
  totalPoops: number;
  averagePerDay: number;
  mostCommonBristol: BristolScale;
  mostCommonColor: PoopColor;
  averageWeight: number;
  averageSize: {
    length: number;
    diameter: number;
    volume: number;
  };
  averageSmell: number;
  averageDuration: number;
  favoriteLocation: LocationType;
  mostProductiveTimeOfDay: TimeOfDay;
  healthScore: number; // 0-100
  streaks: {
    currentStreak: number;
    longestStreak: number;
  };
}

export interface StatDifferences {
  poopFrequency: number; // percentage difference
  avgWeight: number;
  avgSmell: number;
  avgDuration: number;
  bristolVariance: number;
  healthScoreDiff: number;
}

// Date range for comparisons
export interface DateRange {
  start: Date;
  end: Date;
}

// Comparison modes
export enum ComparisonMode {
  USER_VS_USER = 'user-vs-user',
  TODAY_VS_YESTERDAY = 'today-vs-yesterday',
  THIS_WEEK_VS_LAST_WEEK = 'this-week-vs-last-week',
  THIS_MONTH_VS_LAST_MONTH = 'this-month-vs-last-month',
  THIS_YEAR_VS_LAST_YEAR = 'this-year-vs-last-year',
  CUSTOM_DATE_RANGE = 'custom-date-range',
  MORNING_VS_EVENING = 'morning-vs-evening',
  WEEKDAY_VS_WEEKEND = 'weekday-vs-weekend',
  HOME_VS_AWAY = 'home-vs-away',
  SEASONAL = 'seasonal',
}

// Filter options
export interface FilterOptions {
  users?: string[];
  dateRange?: DateRange;
  bristolScales?: BristolScale[];
  colors?: PoopColor[];
  locations?: LocationType[];
  timesOfDay?: TimeOfDay[];
  tags?: string[];
  minWeight?: number;
  maxWeight?: number;
  minSmell?: number;
  maxSmell?: number;
}

// Sort options
export enum SortOption {
  NEWEST = 'newest',
  OLDEST = 'oldest',
  BIGGEST = 'biggest',
  SMALLEST = 'smallest',
  SMELLIEST = 'smelliest',
  LONGEST_DURATION = 'longest-duration',
  SHORTEST_DURATION = 'shortest-duration',
}

// Tech specs for the "Products"
export interface TechSpecs {
  bristolRange: string;
  colorAccuracy: string;
  sizeRange: string;
  weightRange: string;
  smellDetection: string;
  durationTracking: string;
  locationServices: string;
  storage: string;
  sync: string;
  analytics: string;
  comparisons: string;
  accessibility: string;
  privacy: string;
}

// Accessories for the store
export interface Accessory {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  features: string[];
  compatibility: UserType[];
}

// Achievement system
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

// Chart data types
export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface BristolDistribution {
  type: BristolScale;
  count: number;
  percentage: number;
}

export interface ColorDistribution {
  color: PoopColor;
  count: number;
  percentage: number;
}

// Export type
export interface ExportData {
  version: string;
  exportDate: Date;
  users: User[];
  entries: PoopEntry[];
  stats: AggregatedStats[];
}
