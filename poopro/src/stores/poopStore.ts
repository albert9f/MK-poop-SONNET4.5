/**
 * PooPro - Global State Management with Zustand
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, PoopEntry, FilterOptions, SortOption } from '../types';
import { UserType } from '../types';

interface PoopStore {
  // Users
  users: User[];
  currentUser: User | null;
  
  // Poop entries
  entries: PoopEntry[];
  
  // UI State
  theme: 'light' | 'dark' | 'auto';
  sidebarOpen: boolean;
  isLoading: boolean;
  
  // Filters and sorting
  filters: FilterOptions;
  sortBy: SortOption;
  
  // Actions - Users
  addUser: (user: User) => void;
  setCurrentUser: (userId: string) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
  deleteUser: (userId: string) => void;
  
  // Actions - Entries
  addEntry: (entry: PoopEntry) => void;
  updateEntry: (entryId: string, updates: Partial<PoopEntry>) => void;
  deleteEntry: (entryId: string) => void;
  deleteEntries: (entryIds: string[]) => void;
  getEntriesByUser: (userId: string) => PoopEntry[];
  getFilteredEntries: () => PoopEntry[];
  
  // Actions - UI
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  toggleSidebar: () => void;
  setLoading: (isLoading: boolean) => void;
  
  // Actions - Filters
  setFilters: (filters: FilterOptions) => void;
  setSortBy: (sortBy: SortOption) => void;
  clearFilters: () => void;
  
  // Utility actions
  clearAllData: () => void;
  importData: (users: User[], entries: PoopEntry[]) => void;
}

// Create default users with emojis
function createDefaultUsers(): User[] {
  return [
    {
      id: 'matthew-klose',
      name: 'Matthew Klose',
      emoji: '👨',
      type: UserType.HUMAN,
      age: 30,
      weight: 170,
      createdAt: new Date(),
    },
    {
      id: 'ozzie-klose',
      name: 'Ozzie Klose',
      emoji: '🐕',
      type: UserType.DOG,
      breed: 'Golden Retriever',
      age: 5,
      weight: 65,
      createdAt: new Date(),
    },
  ];
}

export const usePoopStore = create<PoopStore>()(
  persist(
    (set, get) => ({
      // Initial state
      users: createDefaultUsers(),
      currentUser: null,
      entries: [],
      theme: 'auto',
      sidebarOpen: true,
      isLoading: false,
      filters: {},
      sortBy: 'newest' as SortOption,

      // User actions
      addUser: (user) =>
        set((state) => ({
          users: [...state.users, user],
        })),

      setCurrentUser: (userId) =>
        set((state) => ({
          currentUser: state.users.find((u) => u.id === userId) || null,
        })),

      updateUser: (userId, updates) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === userId ? { ...user, ...updates } : user
          ),
        })),

      deleteUser: (userId) =>
        set((state) => ({
          users: state.users.filter((u) => u.id !== userId),
          entries: state.entries.filter((e) => e.userId !== userId),
          currentUser: state.currentUser?.id === userId ? null : state.currentUser,
        })),

      // Entry actions
      addEntry: (entry) =>
        set((state) => ({
          entries: [...state.entries, entry],
        })),

      updateEntry: (entryId, updates) =>
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.id === entryId
              ? { ...entry, ...updates, updatedAt: new Date() }
              : entry
          ),
        })),

      deleteEntry: (entryId) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== entryId),
        })),

      deleteEntries: (entryIds) =>
        set((state) => ({
          entries: state.entries.filter((e) => !entryIds.includes(e.id)),
        })),

      getEntriesByUser: (userId) => {
        return get().entries.filter((e) => e.userId === userId);
      },

      getFilteredEntries: () => {
        const { entries, filters, sortBy } = get();
        let filtered = [...entries];

        // Apply filters
        if (filters.users?.length) {
          filtered = filtered.filter((e) => filters.users!.includes(e.userId));
        }

        if (filters.dateRange) {
          filtered = filtered.filter(
            (e) =>
              e.timestamp >= filters.dateRange!.start &&
              e.timestamp <= filters.dateRange!.end
          );
        }

        if (filters.bristolScales?.length) {
          filtered = filtered.filter((e) =>
            filters.bristolScales!.includes(e.bristolScale)
          );
        }

        if (filters.colors?.length) {
          filtered = filtered.filter((e) => filters.colors!.includes(e.color));
        }

        if (filters.locations?.length) {
          filtered = filtered.filter((e) => filters.locations!.includes(e.location));
        }

        if (filters.timesOfDay?.length) {
          filtered = filtered.filter((e) =>
            filters.timesOfDay!.includes(e.timeOfDay)
          );
        }

        if (filters.tags?.length) {
          filtered = filtered.filter((e) =>
            e.tags?.some((tag) => filters.tags!.includes(tag))
          );
        }

        if (filters.minWeight !== undefined) {
          filtered = filtered.filter((e) => (e.weight || 0) >= filters.minWeight!);
        }

        if (filters.maxWeight !== undefined) {
          filtered = filtered.filter((e) => (e.weight || 0) <= filters.maxWeight!);
        }

        if (filters.minSmell !== undefined) {
          filtered = filtered.filter((e) => e.smell.intensity >= filters.minSmell!);
        }

        if (filters.maxSmell !== undefined) {
          filtered = filtered.filter((e) => e.smell.intensity <= filters.maxSmell!);
        }

        // Apply sorting
        filtered.sort((a, b) => {
          switch (sortBy) {
            case 'newest':
              return b.timestamp.getTime() - a.timestamp.getTime();
            case 'oldest':
              return a.timestamp.getTime() - b.timestamp.getTime();
            case 'biggest':
              return (b.weight || 0) - (a.weight || 0);
            case 'smallest':
              return (a.weight || 0) - (b.weight || 0);
            case 'smelliest':
              return b.smell.intensity - a.smell.intensity;
            case 'longest-duration':
              return b.duration - a.duration;
            case 'shortest-duration':
              return a.duration - b.duration;
            default:
              return 0;
          }
        });

        return filtered;
      },

      // UI actions
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setLoading: (isLoading) => set({ isLoading }),

      // Filter actions
      setFilters: (filters) => set({ filters }),
      setSortBy: (sortBy) => set({ sortBy }),
      clearFilters: () => set({ filters: {} }),

      // Utility actions
      clearAllData: () =>
        set({
          users: createDefaultUsers(),
          currentUser: null,
          entries: [],
          filters: {},
        }),

      importData: (users, entries) =>
        set({
          users,
          entries,
        }),
    }),
    {
      name: 'poopro-storage',
      version: 1,
    }
  )
);
