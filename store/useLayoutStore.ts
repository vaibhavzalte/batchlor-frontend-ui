import { create } from 'zustand';
import { ListingCategory } from '@/types/listing.types';

interface LayoutState {
  activeSidebarItem: string;
  setActiveSidebarItem: (item: string) => void;
  activeCategory: ListingCategory | 'all';
  setActiveCategory: (category: ListingCategory | 'all') => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
}

export const useLayoutStore = create<LayoutState>((set) => ({
  activeSidebarItem: 'Home',
  setActiveSidebarItem: (item) => set({ activeSidebarItem: item }),
  activeCategory: 'all',
  setActiveCategory: (category) => set({ activeCategory: category }),
  selectedLocation: 'Pune',
  setSelectedLocation: (location) => set({ selectedLocation: location }),
  selectedTime: 'Any Time',
  setSelectedTime: (time) => set({ selectedTime: time }),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  mobileSidebarOpen: false,
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
}));
